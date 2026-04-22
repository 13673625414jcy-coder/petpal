<template>
  <div class="workbench-container">
    <!-- Left Column: Queue List -->
    <div class="queue-panel">
      <div class="panel-header">
        <span class="title">候诊队列 ({{ queueList.length }})</span>
        <div class="actions">
          <el-icon class="icon-btn"><Filter /></el-icon>
          <el-icon class="icon-btn"><Plus /></el-icon>
        </div>
      </div>
      
      <div class="queue-list">
        <div 
          v-for="(item, index) in queueList" 
          :key="index"
          class="queue-card"
          :class="{ 'active': activePatientId === item.id }"
          @click="selectPatient(item)"
        >
          <div class="card-top">
            <div class="pet-name">
              {{ item.petName }} <el-icon v-if="item.gender === 'male'" color="#409eff"><Male /></el-icon><el-icon v-else color="#f56c6c"><Female /></el-icon>
            </div>
            <div class="time">{{ item.time }}</div>
          </div>
          
          <div class="card-mid">
            <span class="owner">主人: {{ item.owner }}</span>
            <span class="separator">|</span>
            <span class="reason">{{ item.type }}</span>
          </div>
          
          <div class="card-bottom">
            <el-tag size="small" :type="getStatusType(item.status)" effect="dark" class="status-tag">
              {{ getStatusText(item.status) }}
            </el-tag>
            <span class="age-tag">{{ item.age }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Middle Column: Medical Record (SOAP) -->
    <div class="medical-panel" v-if="currentPatient">
      <!-- Patient Header -->
      <div class="patient-header">
        <div class="ph-left">
          <el-avatar :size="48" :src="currentPatient.avatar" shape="circle" class="ph-avatar" />
          <div class="ph-info">
            <div class="ph-name-row">
              <span class="ph-name">{{ currentPatient.petName }}</span>
              <span class="ph-breed">{{ currentPatient.breed }}</span>
            </div>
            <div class="ph-meta">
              <span>ID: #P-2024883</span>
              <span>•</span>
              <span>{{ currentPatient.age }}</span>
              <span>•</span>
              <span>{{ currentPatient.gender === 'male' ? '公' : '母' }} (未绝育)</span>
              <span>•</span>
              <span>{{ currentPatient.weight }}kg</span>
            </div>
          </div>
        </div>
        <div class="ph-actions">
          <el-button class="action-btn" plain>
            <el-icon><Timer /></el-icon> 历史记录
          </el-button>
          <el-button type="primary" class="action-btn">
            <el-icon><FolderChecked /></el-icon> 保存病历
          </el-button>
        </div>
      </div>
      
      <!-- SOAP Content -->
      <div class="soap-content">
        <!-- Subjective -->
        <div class="soap-card">
          <div class="card-title">
            <el-icon color="#409eff"><ChatLineSquare /></el-icon>
            <span>主诉 (SUBJECTIVE)</span>
            <span class="mic-btn"><el-icon><Microphone /></el-icon> 语音录入</span>
          </div>
          <div class="input-group">
            <label>主要症状</label>
            <el-input 
              v-model="soapData.symptom" 
              type="textarea" 
              :rows="3" 
              placeholder="描述宠物主诉求..."
              resize="none"
            />
          </div>
          <div class="input-group mt-4">
            <label>既往史备注</label>
            <div class="history-tag">去年有皮肤过敏史</div>
          </div>
        </div>
        
        <!-- Objective -->
        <div class="soap-card">
          <div class="card-title">
            <el-icon color="#67c23a"><Monitor /></el-icon>
            <span>客观检查 (OBJECTIVE)</span>
            <span class="add-btn">+ 添加生命体征</span>
          </div>
          
          <div class="vitals-grid">
            <div class="vital-box">
              <div class="label">体温 (Temp)</div>
              <div class="value">38.9 <span class="unit">°C</span></div>
            </div>
            <div class="vital-box">
              <div class="label">心率 (HR)</div>
              <div class="value">110 <span class="unit">bpm</span></div>
            </div>
            <div class="vital-box">
              <div class="label">呼吸 (RR)</div>
              <div class="value">24 <span class="unit">bpm</span></div>
            </div>
            <div class="vital-box">
              <div class="label">CRT</div>
              <div class="value">&lt; 2 <span class="unit">sec</span></div>
            </div>
          </div>
          
          <div class="input-group mt-4">
            <label>体格检查详情</label>
            <el-input 
              v-model="soapData.examDetails" 
              type="textarea" 
              :rows="3" 
              placeholder="详细体征描述..."
              resize="none"
            />
          </div>
        </div>
        
        <!-- Assessment -->
        <div class="soap-card assessment-card">
          <div class="card-title">
            <el-icon color="#e6a23c"><DataAnalysis /></el-icon>
            <span>评估 (ASSESSMENT)</span>
          </div>
          <div class="input-group">
            <label>初步诊断</label>
            <div class="diagnosis-tags">
              <el-tag closable effect="dark" type="warning" class="diag-tag">左肘关节炎</el-tag>
              <el-button size="small" plain class="add-diag-btn">+ 添加诊断</el-button>
            </div>
          </div>
           <div class="input-group mt-4">
            <el-input 
              v-model="soapData.assessment" 
              type="textarea" 
              :rows="2" 
              placeholder="鉴别诊断及分析..."
              resize="none"
            />
          </div>
        </div>
      </div>
    </div>
    
    <!-- Right Column: Images & Timeline -->
    <div class="aux-panel">
      <!-- Tabs -->
      <div class="aux-tabs">
        <div class="tab active">影像查看</div>
        <div class="tab">医疗历史</div>
      </div>
      
      <!-- DICOM Viewer Placeholder -->
      <div class="dicom-section">
        <div class="section-header">
          <span><el-icon><Picture /></el-icon> 数字DICOM影像</span>
          <span class="fullscreen-btn">全屏</span>
        </div>
        <div class="main-image">
           <!-- X-Ray Placeholder Art -->
           <svg viewBox="0 0 200 240" class="xray-svg">
             <rect width="100%" height="100%" fill="#000"/>
             <path d="M50,40 Q100,20 150,40 Q160,80 150,120 Q140,180 100,200 Q60,180 50,120 Q40,80 50,40" fill="none" stroke="#333" stroke-width="2"/>
             <path d="M80,60 L120,60 L100,180 Z" fill="rgba(255,255,255,0.1)"/>
             <circle cx="100" cy="90" r="10" fill="rgba(255,255,255,0.2)"/>
             <!-- Ribs -->
             <path d="M60,70 Q100,80 140,70" stroke="rgba(255,255,255,0.3)" fill="none"/>
             <path d="M60,90 Q100,100 140,90" stroke="rgba(255,255,255,0.3)" fill="none"/>
             <path d="M65,110 Q100,120 135,110" stroke="rgba(255,255,255,0.3)" fill="none"/>
           </svg>
           <div class="img-date">2024-05-12</div>
        </div>
        <div class="thumbnails">
          <div class="thumb"></div>
          <div class="thumb"></div>
          <div class="thumb more">+4</div>
        </div>
      </div>
      
      <!-- Timeline -->
      <div class="timeline-section">
        <div class="section-header">
          <span><el-icon><Clock /></el-icon> 医疗时间轴</span>
        </div>
        <div class="timeline">
          <div class="tl-item active">
            <div class="tl-dot"></div>
            <div class="tl-content">
              <div class="tl-date">今天</div>
              <div class="tl-title">常规体检 & 疫苗</div>
              <div class="tl-doc">主治医师: 王医生</div>
              <el-tag size="small" class="mt-1">进行中</el-tag>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot"></div>
            <div class="tl-content">
              <div class="tl-date">2023年11月15日</div>
              <div class="tl-title">皮肤病复诊</div>
              <div class="tl-desc">开具处方: Apoquel 5.4mg</div>
              <el-tag size="small" type="info" class="mt-1">已完成</el-tag>
            </div>
          </div>
          <div class="tl-item">
            <div class="tl-dot"></div>
            <div class="tl-content">
              <div class="tl-date">2023年10月02日</div>
              <div class="tl-title">年度疫苗接种</div>
              <div class="tl-desc">DHPPi + L4</div>
              <el-tag size="small" type="info" class="mt-1">已完成</el-tag>
            </div>
          </div>
        </div>
      </div>
      
      <div class="bottom-upload">
        <el-button class="upload-btn" icon="Upload">上传新文件</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { 
  Filter, Plus, Male, Female, Timer, FolderChecked, 
  ChatLineSquare, Microphone, Monitor, DataAnalysis, 
  Picture, Clock
} from '@element-plus/icons-vue'

interface QueueItem {
  id: number
  time: string
  petName: string
  breed: string
  avatar: string
  status: 'in-progress' | 'waiting' | 'checked-in' | 'pending'
  owner: string
  type: string
  age: string
  gender: 'male' | 'female'
  weight: number
}

const activePatientId = ref(1)

const queueList = ref<QueueItem[]>([
  {
    id: 1,
    time: '10:30',
    petName: '豆豆',
    breed: '金毛寻回犬',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    status: 'in-progress',
    owner: '李先生',
    type: '全科检查',
    age: '3岁',
    gender: 'male',
    weight: 28.5
  },
  {
    id: 2,
    time: '11:00',
    petName: '咪咪',
    breed: '英国短毛猫',
    avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
    status: 'checked-in',
    owner: '张女士',
    type: '疫苗接种',
    age: '1岁',
    gender: 'female',
    weight: 4.2
  },
  {
    id: 3,
    time: '11:15',
    petName: '旺财',
    breed: '威尔士柯基',
    avatar: 'https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png',
    status: 'waiting',
    owner: '王小姐',
    type: '皮肤复查',
    age: '2岁',
    gender: 'male',
    weight: 12.0
  },
  {
    id: 4,
    time: '11:45',
    petName: '大黑',
    breed: '拉布拉多',
    avatar: '',
    status: 'pending',
    owner: '陈先生',
    type: '常规体检',
    age: '4岁',
    gender: 'male',
    weight: 30.0
  }
])

const currentPatient = ref(queueList.value[0])

const soapData = ref({
  symptom: '',
  examDetails: '精神状态良好。心肺听诊未见异常杂音。腹部触诊软，无明显痛感。耳道清洁。左前肢轻微跛行，触诊肘关节有敏感反应。',
  assessment: ''
})

const selectPatient = (item: QueueItem) => {
  activePatientId.value = item.id
  currentPatient.value = item
}

const getStatusType = (status: string) => {
  switch (status) {
    case 'in-progress': return 'primary' // Element Plus Primary is now Brand Color
    case 'checked-in': return 'success'
    case 'waiting': return 'warning'
    default: return 'info'
  }
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'in-progress': return '进行中'
    case 'checked-in': return '已签到'
    case 'waiting': return '等待中'
    case 'pending': return '未到'
    default: return status
  }
}
</script>

<style scoped lang="scss">
.workbench-container {
  display: grid;
  grid-template-columns: 280px 1fr 300px;
  height: 100%;
  background-color: var(--app-bg);
  gap: 1px; /* Borders via background */
}

  /* Left Queue Panel */
  .queue-panel {
    background-color: var(--sidebar-bg);
    border-right: 1px solid #2c2d33;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    
    .panel-header {
      height: 60px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      border-bottom: 1px solid #2c2d33;
      
      .title {
        font-weight: 600;
        color: var(--text-secondary);
      }
      
      .actions {
        display: flex;
        gap: 12px;
        
        .icon-btn {
          cursor: pointer;
          color: var(--text-secondary);
          &:hover { color: var(--text-primary); }
        }
      }
    }
    
    .queue-list {
      flex: 1;
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 0;
    
    .queue-card {
      background-color: var(--card-bg);
      border: 1px solid transparent;
      border-radius: 12px;
      padding: 16px;
      cursor: pointer;
      transition: all 0.2s;
      
      &:hover {
        background-color: #25262b;
      }
      
      &.active {
        border-color: var(--brand-color);
        background-color: rgba(230, 162, 60, 0.05);
      }
      
      .card-top {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        
        .pet-name {
          font-weight: 600;
          font-size: 16px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .time {
          font-family: monospace;
          color: var(--text-secondary);
        }
      }
      
      .card-mid {
        font-size: 12px;
        color: var(--text-secondary);
        margin-bottom: 12px;
        
        .separator { margin: 0 6px; opacity: 0.5; }
      }
      
      .card-bottom {
        display: flex;
        align-items: center;
        gap: 8px;
        
        .age-tag {
          font-size: 12px;
          color: var(--text-disabled);
          background-color: rgba(255,255,255,0.05);
          padding: 2px 6px;
          border-radius: 4px;
        }
      }
    }
  }
}

  /* Middle Medical Panel */
  .medical-panel {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
    
    .patient-header {
      padding: 24px 32px;
      flex-shrink: 0;
      background-color: var(--app-bg);
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #2c2d33;
      
      .ph-left {
        display: flex;
        align-items: center;
        gap: 16px;
        
        .ph-info {
          .ph-name-row {
            display: flex;
            align-items: baseline;
            gap: 12px;
            margin-bottom: 4px;
            
            .ph-name {
              font-size: 24px;
              font-weight: bold;
            }
            
            .ph-breed {
              color: var(--brand-color);
              background-color: var(--brand-color-bg);
              padding: 2px 8px;
              border-radius: 4px;
              font-size: 12px;
            }
          }
          
          .ph-meta {
            color: var(--text-secondary);
            font-size: 13px;
            display: flex;
            gap: 8px;
          }
        }
      }
      
      .ph-actions {
        display: flex;
        gap: 12px;
        
        .action-btn {
          border-radius: 8px;
          height: 40px;
        }
      }
    }
    
    .soap-content {
      flex: 1;
      overflow-y: auto;
      padding: 24px 32px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      min-height: 0;
    
    .soap-card {
      background-color: var(--card-bg);
      border-radius: 12px;
      padding: 20px;
      border: 1px solid var(--card-border);
      
      &.assessment-card {
        border-left: 4px solid var(--brand-color);
      }
      
      .card-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        margin-bottom: 16px;
        color: var(--brand-color);
        
        .mic-btn, .add-btn {
          margin-left: auto;
          font-size: 12px;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          &:hover { color: var(--text-primary); }
        }
      }
      
      .input-group {
        label {
          display: block;
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }
        
        .history-tag {
          background-color: rgba(255,255,255,0.05);
          padding: 8px 12px;
          border-radius: 6px;
          display: inline-block;
          color: var(--text-primary);
          font-size: 13px;
        }
        
        .diagnosis-tags {
          display: flex;
          gap: 8px;
          align-items: center;
          
          .add-diag-btn {
            background: transparent;
            border: 1px dashed #606266;
            color: #909399;
          }
        }
      }
      
      .vitals-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
        
        .vital-box {
          background-color: #26272c;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #363840;
          
          .label {
            font-size: 11px;
            color: var(--text-secondary);
            margin-bottom: 4px;
          }
          
          .value {
            font-size: 20px;
            font-weight: bold;
            color: var(--text-primary);
            
            .unit {
              font-size: 12px;
              font-weight: normal;
              color: var(--text-disabled);
            }
          }
        }
      }
    }
  }
}

  /* Right Aux Panel */
  .aux-panel {
    background-color: var(--sidebar-bg);
    border-left: 1px solid #2c2d33;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    
    .aux-tabs {
      display: flex;
      border-bottom: 1px solid #2c2d33;
      flex-shrink: 0;
      
      .tab {
        flex: 1;
        text-align: center;
        padding: 16px 0;
        color: var(--text-secondary);
        cursor: pointer;
        position: relative;
        font-size: 14px;
        
        &.active {
          color: var(--brand-color);
          font-weight: 600;
          
          &::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 20px;
            height: 2px;
            background-color: var(--brand-color);
          }
        }
      }
    }
    
    .section-header {
      padding: 16px 20px;
      font-weight: 600;
      font-size: 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--brand-color);
      flex-shrink: 0;
      
      .fullscreen-btn {
        font-size: 12px;
        color: var(--brand-color);
        cursor: pointer;
      }
    }
    
    .dicom-section {
      padding: 0 20px;
      margin-bottom: 24px;
      flex-shrink: 0;
      
      .main-image {
        aspect-ratio: 1;
        background-color: #000;
        border-radius: 8px;
        overflow: hidden;
        position: relative;
        border: 1px solid #333;
        
        .xray-svg {
          width: 100%;
          height: 100%;
          opacity: 0.8;
        }
        
        .img-date {
          position: absolute;
          bottom: 8px;
          left: 8px;
          font-size: 10px;
          color: rgba(255,255,255,0.6);
        }
      }
      
      .thumbnails {
        display: flex;
        gap: 8px;
        margin-top: 8px;
        
        .thumb {
          width: 60px;
          height: 60px;
          background-color: #333;
          border-radius: 4px;
          cursor: pointer;
          
          &.more {
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-secondary);
            font-size: 12px;
            background-color: #222;
          }
        }
      }
    }
    
    .timeline-section {
      flex: 1;
      padding: 0 20px;
      overflow-y: auto;
      min-height: 0;
      
      .timeline {
        padding-left: 10px;
        border-left: 1px solid #333;
        margin-left: 10px;
        
        .tl-item {
          position: relative;
          padding-bottom: 32px;
          padding-left: 20px;
          
          .tl-dot {
            width: 8px;
            height: 8px;
            background-color: #606266;
            border-radius: 50%;
            position: absolute;
            left: -14.5px;
            top: 6px;
            border: 2px solid var(--sidebar-bg);
          }
          
          &.active .tl-dot {
            background-color: var(--brand-color);
            box-shadow: 0 0 0 2px rgba(230, 162, 60, 0.2);
          }
          
          .tl-content {
            .tl-date {
              font-size: 12px;
              color: var(--text-secondary);
              margin-bottom: 4px;
            }
            
            .tl-title {
              font-weight: 600;
              color: var(--text-primary);
              margin-bottom: 2px;
            }
            
            .tl-desc, .tl-doc {
              font-size: 12px;
              color: var(--text-disabled);
            }
          }
        }
      }
    }
    
    .bottom-upload {
      padding: 20px;
      border-top: 1px solid #2c2d33;
      flex-shrink: 0;
      
      .upload-btn {
        width: 100%;
        background-color: transparent;
        border: 1px solid #444;
        color: var(--text-secondary);
        
        &:hover {
          border-color: var(--brand-color);
          color: var(--brand-color);
        }
      }
    }
  }

.mt-1 { margin-top: 4px; }
.mt-4 { margin-top: 16px; }
</style>
