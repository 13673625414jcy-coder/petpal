<template>
  <div class="medical-view-container">
    <!-- Top Section: Data Overview Cards -->
    <el-row :gutter="20" class="data-overview-row">
      <el-col :span="16">
        <el-card class="data-card revenue-card" shadow="hover">
          <div class="card-header">
            <span class="card-title">今日总营收</span>
            <div class="time-tabs">
              <span class="time-tab active">今日</span>
              <span class="time-tab">本周</span>
              <span class="time-tab">本月</span>
            </div>
          </div>
          <div class="revenue-content">
            <div class="revenue-value">
              ¥12,450<span class="decimal">.00</span>
              <span class="growth">+15.3%</span>
            </div>
            <div class="chart-placeholder">
              <div ref="revenueChartRef" class="revenue-chart"></div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-card class="data-card prescription-card" shadow="hover">
              <div class="card-header">
                <span class="card-title">待处理处方</span>
                <el-icon :size="24" color="#e6a23c"><Document /></el-icon>
              </div>
              <div class="card-content">
                <div class="main-value">8<span class="unit">单</span></div>
                <div class="sub-info">较昨日 +2</div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="24">
            <el-card class="data-card hospitalized-card" shadow="hover">
              <div class="card-header">
                <span class="card-title">住院宠物</span>
                <el-icon :size="24" color="#409eff"><HomeFilled /></el-icon>
              </div>
              <div class="card-content">
                <div class="main-value">12<span class="unit">只</span></div>
                <div class="sub-info">
                  <el-avatar :size="24" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
                  <el-avatar :size="24" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" />
                  <span class="more-pets">+10</span>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </el-col>
    </el-row>

    <!-- Bottom Section: Today's Appointments -->
    <el-card class="appointment-card" shadow="hover">
      <div class="card-header">
        <span class="card-title">今日预约</span>
        <el-tag size="small" type="warning" effect="dark">5 待办</el-tag>
        <div class="header-actions">
          <el-button text class="date-nav-btn"><el-icon><ArrowLeft /></el-icon></el-button>
          <span class="current-date">2023年10月24日</span>
          <el-button text class="date-nav-btn"><el-icon><ArrowRight /></el-icon></el-button>
          <el-button text type="primary" class="view-all-btn">查看全部 <el-icon><DArrowRight /></el-icon></el-button>
        </div>
      </div>
      <el-table :data="paginatedAppointmentData" style="width: 100%" class="appointment-table">
        <el-table-column prop="time" label="时间" width="80" />
        <el-table-column label="宠物信息" width="180">
          <template #default="scope">
            <div class="pet-info-cell">
              <el-avatar :size="32" :src="scope.row.avatar" shape="square" />
              <div class="pet-details">
                <span class="pet-name">{{ scope.row.petName }}</span>
                <span class="pet-breed">{{ scope.row.breed }}</span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="owner" label="宠主" width="100" />
        <el-table-column prop="service" label="服务项目" />
        <el-table-column prop="doctor" label="医生/美容师" width="120" />
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)" size="small">{{ scope.row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80">
          <template #default="scope">
            <el-button text circle><el-icon><Edit /></el-icon></el-button>
            <el-dropdown trigger="click">
              <el-button text circle><el-icon><MoreFilled /></el-icon></el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>详情</el-dropdown-item>
                  <el-dropdown-item>取消</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="appointmentData.length"
          :page-size="pageSize"
          v-model:current-page="currentPage"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Document, HomeFilled, ArrowLeft, ArrowRight, DArrowRight, Edit, MoreFilled } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()

const revenueChartRef = ref<HTMLElement | null>(null)
let revenueChart: echarts.ECharts | null = null

const initChart = () => {
  if (revenueChartRef.value) {
    revenueChart = echarts.init(revenueChartRef.value)
    const option = {
      grid: {
        left: '0%',
        right: '0%',
        bottom: '0%',
        top: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
        axisLabel: {
          color: '#909399'
        },
        axisLine: {
          lineStyle: {
            color: '#303133'
          }
        },
        axisTick: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        show: false,
        splitLine: {
          show: false
        }
      },
      series: [
        {
          name: '营收',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: '#1a1b1e',
            borderColor: '#e6a23c',
            borderWidth: 2
          },
          lineStyle: {
            color: '#e6a23c',
            width: 3,
            shadowColor: 'rgba(230, 162, 60, 0.5)',
            shadowBlur: 10
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(230, 162, 60, 0.3)'
              },
              {
                offset: 1,
                color: 'rgba(230, 162, 60, 0)'
              }
            ])
          },
          data: [25, 15, 60, 30, 70, 75, 80]
        }
      ]
    }
    revenueChart.setOption(option)
  }
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', () => {
    revenueChart?.resize()
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', () => {
    revenueChart?.resize()
  })
  revenueChart?.dispose()
})

// 分页
const currentPage = ref(1)
const pageSize = 4
const paginatedAppointmentData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return appointmentData.value.slice(start, end)
})
const handlePageChange = (val: number) => {
  currentPage.value = val
}

const goToAllAppointments = () => {
  router.push('/medical/appointments')
}

// 预约数据
const appointmentData = ref([
  {
    time: '10:30',
    petName: '豆豆',
    breed: '金毛寻回犬',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    owner: '王女士',
    service: '常规疫苗接种',
    doctor: 'Dr. Zhang',
    status: '接诊中'
  },
  {
    time: '14:00',
    petName: '米粒',
    breed: '布偶猫',
    avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
    owner: '李先生',
    service: '皮肤病复查',
    doctor: 'Dr. Liu',
    status: '待确认'
  },
  {
    time: '15:30',
    petName: '皮皮',
    breed: '柯基',
    avatar: 'https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png',
    owner: '张小姐',
    service: '洗护套餐',
    doctor: 'Lisa (美容)',
    status: '未开始'
  },
  {
    time: '16:45',
    petName: '花卷',
    breed: '泰迪',
    avatar: 'https://cube.elemecdn.com/1/8e/a042a262df4265471c293444b9d3dpng.png',
    owner: '赵女士',
    service: '绝育手术',
    doctor: 'Dr. Zhang',
    status: '未开始'
  }
])

// 根据状态获取 Element Plus Tag 类型
const getStatusType = (status: string) => {
  switch (status) {
    case '接诊中': return 'primary'
    case '待确认': return 'warning'
    case '未开始': return 'info'
    default: return ''
  }
}
</script>

<style scoped lang="scss">
.medical-view-container {
  padding: 20px;
  background-color: var(--app-bg);
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.data-overview-row {
  flex-shrink: 0;
}

.data-card {
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 20px;
  color: var(--text-primary);
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    
    .card-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-secondary);
    }
    
    .time-tabs {
      display: flex;
      background-color: #26272c;
      border-radius: 8px;
      padding: 4px;
      
      .time-tab {
        padding: 4px 12px;
        border-radius: 6px;
        font-size: 12px;
        cursor: pointer;
        color: var(--text-secondary);
        
        &.active {
          background-color: var(--brand-color);
          color: #1a1b1e;
          font-weight: 600;
        }
      }
    }
  }
}

.revenue-card {
  .revenue-content {
    .revenue-value {
      font-size: 36px;
      font-weight: bold;
      color: var(--text-primary);
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-bottom: 10px;
      
      .decimal {
        font-size: 24px;
        color: var(--text-secondary);
      }
      
      .growth {
        font-size: 14px;
        color: #67c23a;
        background-color: rgba(103, 194, 58, 0.1);
        padding: 2px 8px;
        border-radius: 4px;
      }
    }
    
    .chart-placeholder {
      height: 100px;
      width: 100%;
      
      .revenue-chart {
        width: 100%;
        height: 100%;
      }
    }
  }
}

.prescription-card, .hospitalized-card {
  position: relative;
  overflow: hidden;

  .background-icon {
    position: absolute;
    right: -20px;
    bottom: -20px;
    font-size: 100px;
    color: rgba(255, 255, 255, 0.05);
    z-index: 0;
    line-height: 1;
  }
  
  .card-header {
    margin-bottom: 16px;
    position: relative;
    z-index: 1;
  }
  
  .card-content {
    display: flex;
    flex-direction: column;
    
    .main-value {
      font-size: 32px;
      font-weight: bold;
      color: var(--text-primary);
      margin-bottom: 8px;
      
      .unit {
        font-size: 16px;
        color: var(--text-secondary);
      }
    }
    
    .sub-info {
      font-size: 13px;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 8px;
      
      .more-pets {
        background-color: rgba(255,255,255,0.05);
        padding: 2px 8px;
        border-radius: 4px;
        color: var(--text-primary);
      }
    }
  }
}

.appointment-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 20px;
  
  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    
    .card-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--text-secondary);
      margin-right: 10px;
    }
    
    .header-actions {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      
      .date-nav-btn {
        color: var(--text-secondary);
        &:hover { color: var(--brand-color); }
      }
      
      .current-date {
        font-weight: 600;
        color: var(--text-primary);
      }
      
      .view-all-btn {
        color: var(--brand-color);
        display: flex;
        align-items: center;
        gap: 4px;
      }
    }
  }
  
  .appointment-table {
      flex: 1;
      overflow: hidden;
      
      :deep(.el-table__inner-wrapper) {
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      
      :deep(.el-table__header-wrapper) {
        flex-shrink: 0;
      }
      
      :deep(.el-table__body-wrapper) {
        flex: 1;
        overflow-y: auto;
      }
      
      // 强制覆盖 Element Plus 表格的所有背景和颜色
      :deep(.el-table),
      :deep(.el-table__inner-wrapper),
      :deep(.el-table__header-wrapper),
      :deep(.el-table__body-wrapper),
      :deep(.el-table__footer-wrapper),
      :deep(tr),
      :deep(th),
      :deep(td) {
        background-color: #000000 !important;
        color: #ffffff !important;
        border-color: #1e1f23 !important;
        --el-table-bg-color: #000000 !important;
        --el-table-tr-bg-color: #000000 !important;
        --el-table-header-bg-color: #1a1b1e !important;
        --el-table-row-hover-bg-color: #1a1b1e !important;
        --el-table-border-color: #333333 !important;
        --el-table-header-text-color: #ffffff !important;
        --el-table-text-color: #ffffff !important;
      }

      :deep(.el-table) {
        // 移除 Element Plus 默认的边框和背景
        &::before, &::after {
          display: none;
        }
        
        .el-table__inner-wrapper {
          border-radius: 8px; // 整体圆角
        }

        th.el-table__cell {
          background-color: #1a1b1e !important;
          color: #909399 !important;
          border-bottom: 1px solid #333333 !important;
        }
        
        tr, tr.el-table__row {
          background-color: #000000 !important;
          
          &:hover {
            background-color: #1a1b1e !important;
            
            td.el-table__cell {
              background-color: #1a1b1e !important;
            }
          }
        }
        
        td.el-table__cell {
          border-bottom: 1px solid #333333 !important;
          background-color: #000000 !important;
          color: #ffffff !important;
        }
      }
      
      .pet-info-cell {
        display: flex;
        align-items: center;
        gap: 10px;
        
        .pet-details {
          display: flex;
          flex-direction: column;
          
          .pet-name {
            font-weight: 600;
            color: var(--text-primary);
          }
          
          .pet-breed {
            font-size: 12px;
            color: var(--text-secondary);
          }
        }
      }
    }

    .pagination-container {
      display: flex;
      justify-content: flex-end; /* Align to right */
      margin-top: 20px;
      
      :deep(.el-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
        background-color: var(--brand-color);
        color: #1a1b1e;
      }
    }
}
</style>
