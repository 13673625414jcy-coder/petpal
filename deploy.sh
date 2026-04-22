#!/bin/bash

# 配置变量
HOST="8.148.151.15"
USER="root"
LOCAL_DIST="dist/"
LOCAL_CONF="nginx.conf"
REMOTE_PATH="/var/www/petpal"

echo "🚀 开始部署流程..."

# 1. 检查本地资源
if [ ! -d "$LOCAL_DIST" ]; then
    echo "❌ 错误: 本地 dist 目录不存在，请先运行 npm run build"
    exit 1
fi

# 2. 本地打包静态资源以加快传输
echo "📦 正在打包静态资源..."
tar -czf dist.tar.gz -C "$LOCAL_DIST" .

# 3. 创建远程目录
echo "📁 正在创建远程目录..."
ssh -o StrictHostKeyChecking=no "$USER@$HOST" "mkdir -p $REMOTE_PATH"

# 4. 上传文件
echo "📤 正在上传静态资源..."
scp dist.tar.gz "$USER@$HOST:$REMOTE_PATH/"
echo "📤 正在上传 Nginx 配置..."
scp "$LOCAL_CONF" "$USER@$HOST:$REMOTE_PATH/"

# 5. 远程部署操作
echo "🛠️ 正在服务器上执行部署指令 (安装 Nginx, 配置, 重启)..."
ssh "$USER@$HOST" << EOF
    # 更新并安装 Nginx
    apt-get update && apt-get install -y nginx
    
    # 准备项目目录
    mkdir -p $REMOTE_PATH/dist
    
    # 解压资源
    tar -xzf $REMOTE_PATH/dist.tar.gz -C $REMOTE_PATH/dist
    
    # 应用 Nginx 配置
    cp $REMOTE_PATH/nginx.conf /etc/nginx/sites-available/petpal
    ln -sf /etc/nginx/sites-available/petpal /etc/nginx/sites-enabled/default
    
    # 检查配置并重启
    nginx -t && systemctl restart nginx
    
    # 清理远程临时文件
    rm $REMOTE_PATH/dist.tar.gz
EOF

# 6. 清理本地临时文件
rm dist.tar.gz

echo "✅ 部署完成！"
echo "🌐 请访问: http://$HOST"
