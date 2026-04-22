<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="container footer-content">
      <div class="footer-section brand">
        <h3>PetPal</h3>
        <p>连接宠物与爱心家庭，提供顶级宠物护理服务。</p>
      </div>
      
      <div class="footer-section links">
        <h4>快速链接</h4>
        <ul>
          <li><a href="#">首页</a></li>
          <li><a href="#">领养</a></li>
          <li><a href="#">服务</a></li>
          <li><a href="#">联系我们</a></li>
        </ul>
      </div>

      <div class="footer-section social">
        <h4>关注我们</h4>
        <div class="social-icons">
          <span class="social-icon">微博</span>
          <span class="social-icon">微信</span>
          <span class="social-icon">抖音</span>
        </div>
      </div>
    </div>
    <div class="copyright">
      &copy; {{ year }} PetPal 公司 版权所有
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  background-color: var(--bg-card);
  color: var(--text-primary);
  padding: 64px 0 32px;
  margin-top: auto;
  border-top: 1px solid var(--border-color);

  .footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 40px;
    margin-bottom: 40px;
  }

  .footer-section {
    h3 {
      font-size: 24px;
      margin-bottom: 16px;
      color: var(--primary-color);
      font-weight: 700;
    }
    h4 {
      margin-bottom: 16px;
      color: var(--text-primary);
      font-weight: 600;
    }
    p {
      color: var(--text-secondary);
      line-height: 1.6;
    }
  }

  .links ul {
    list-style: none;
    li {
      margin-bottom: 8px;
      a {
        color: var(--text-secondary);
        &:hover {
          color: var(--primary-color);
        }
      }
    }
  }
  
  .social-icons {
    display: flex;
    gap: 16px;
    
    .social-icon {
      color: var(--text-secondary);
      cursor: pointer;
      &:hover {
        color: var(--primary-color);
      }
    }
  }

  .copyright {
    text-align: center;
    border-top: 1px solid var(--border-color);
    padding-top: 32px;
    color: var(--text-secondary);
    font-size: 14px;
  }
}
</style>
