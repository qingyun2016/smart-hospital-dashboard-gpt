<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import EChart from './components/EChart.vue'

// Show the operational wall immediately; the reference login screen remains
// available from the header for a quick visual comparison.
const loggedIn = ref(true)
const theme = ref('blue')
const now = ref(new Date())
const clock = computed(() => `${now.value.getFullYear()}-${String(now.value.getMonth()+1).padStart(2,'0')}-${String(now.value.getDate()).padStart(2,'0')} ${String(now.value.getHours()).padStart(2,'0')}:${String(now.value.getMinutes()).padStart(2,'0')}:${String(now.value.getSeconds()).padStart(2,'0')}`)
const timer = setInterval(() => now.value = new Date(), 1000)
onBeforeUnmount(() => clearInterval(timer))
const deptPool = [
  { name:'呼吸内科', value:1550 }, { name:'消化内科', value:1320 }, { name:'心血管内科', value:1150 },
  { name:'神经内科', value:960 }, { name:'骨科', value:820 }, { name:'儿科', value:680 },
  { name:'妇产科', value:740 }, { name:'肿瘤科', value:890 }, { name:'泌尿外科', value:610 },
  { name:'眼科', value:530 }, { name:'内分泌科', value:770 }, { name:'急诊医学科', value:1080 },
]
const departmentFrame = ref(0)
const hours = ['08时','09时','10时','11时','12时','13时','14时','15时','16时']
const base = { backgroundColor: 'transparent', animationDuration: 900, animationDurationUpdate: 1200, animationEasingUpdate: 'cubicOut', textStyle: { color: '#9ab9d5', fontFamily: 'Microsoft YaHei, sans-serif', fontSize: 10 }, grid: { left: 40, right: 14, top: 30, bottom: 26 }, tooltip: { trigger: 'axis', backgroundColor: '#06234a', borderColor: '#15baff', textStyle: { color: '#dff7ff' } } }
const outpatient = ref({ ...base, legend: { top: 2, data: ['门诊','急诊'], textStyle: { color:'#9dc2df', fontSize:10 } }, xAxis:{type:'category',data:hours,axisLabel:{color:'#9bb8d2',fontSize:9},axisLine:{lineStyle:{color:'#2b6592'}},axisTick:{show:false}}, yAxis:{type:'value',splitLine:{lineStyle:{color:'rgba(63,129,176,.35)',type:'dashed'}},axisLabel:{color:'#9bb8d2',fontSize:9}}, series:[{name:'门诊',type:'line',smooth:true,symbolSize:4,data:[320,680,920,850,520,610,810,760,510],lineStyle:{color:'#19c7ff',width:2},itemStyle:{color:'#19c7ff'},areaStyle:{color:'rgba(10,160,255,.25)'}},{name:'急诊',type:'line',smooth:true,symbolSize:3,data:[80,110,140,120,105,115,145,132,98],lineStyle:{color:'#ffbd3f',width:2},itemStyle:{color:'#ffbd3f'},areaStyle:{color:'rgba(255,180,40,.12)'}}] })
const departments = computed(() => {
  const visible = Array.from({ length: 8 }, (_, i) => deptPool[(departmentFrame.value + i) % deptPool.length])
  const colors = ['#35caff','#ffad28','#03d1a6','#49d8fa','#f39c25','#04d29e','#58a8ff','#c087ff']
  return { ...base, grid:{left:86,right:35,top:12,bottom:12}, xAxis:{type:'value',max:1800,axisLabel:{color:'#8eafc9',fontSize:9},splitLine:{lineStyle:{color:'rgba(63,129,176,.25)',type:'dashed'}},axisLine:{show:false}}, yAxis:{type:'category',data:visible.map(d=>d.name),axisLabel:{color:'#c6def3',fontSize:10},axisLine:{show:false},axisTick:{show:false}}, series:[{type:'bar',barWidth:9,data:visible.map((d,i)=>({value:d.value,itemStyle:{color:colors[(i+departmentFrame.value)%colors.length]}})),showBackground:true,backgroundStyle:{color:'rgba(28,75,117,.35)'}}] }
})
const income = { ...base, grid:{left:10,right:12,top:8,bottom:8}, tooltip:{trigger:'item',backgroundColor:'#06234a',borderColor:'#15baff',textStyle:{color:'#dff7ff'}}, series:[{type:'pie',radius:['40%','68%'],center:['52%','53%'],startAngle:90,avoidLabelOverlap:true,itemStyle:{borderColor:'#08204a',borderWidth:3},label:{show:true,color:'#bdd9ef',fontSize:9,formatter:'{b}\n{d}%'},labelLine:{length:8,length2:7,lineStyle:{color:'#4f9dce'}},data:[{name:'药品收入',value:40.41,itemStyle:{color:'#12b8f4'}},{name:'检查收入',value:27.98,itemStyle:{color:'#16c9d4'}},{name:'治疗收入',value:18.65,itemStyle:{color:'#06c99c'}},{name:'手术收入',value:9.07,itemStyle:{color:'#ffbb37'}},{name:'其他收入',value:3.89,itemStyle:{color:'#857cff'}}]}] }
const beds = ref({ ...base, grid:{left:44,right:24,top:25,bottom:22}, legend:{top:0,data:['床位使用率','目标值'],textStyle:{color:'#a5c8e1',fontSize:9}}, xAxis:{type:'category',data:['周一','周二','周三','周四','周五','周六','周日'],axisLabel:{color:'#91b2ce',fontSize:9},axisLine:{lineStyle:{color:'#2b6592'}},axisTick:{show:false}}, yAxis:{type:'value',min:0,max:100,axisLabel:{formatter:'{value}%',color:'#91b2ce',fontSize:9},splitLine:{lineStyle:{color:'rgba(63,129,176,.28)',type:'dashed'}}}, series:[{name:'床位使用率',type:'line',smooth:true,areaStyle:{color:'rgba(16,179,234,.22)'},lineStyle:{color:'#16c9ee',width:2},symbolSize:4,data:[79,83,86,89,84,86,87]},{name:'目标值',type:'line',symbol:'none',lineStyle:{color:'#21d49b',type:'dashed'},data:[85,85,85,85,85,85,85]}] })
const trend = ref({ ...base, grid:{left:38,right:36,top:27,bottom:23}, legend:{top:0,data:['门诊量','住院量','医疗收入'],textStyle:{color:'#a6c8df',fontSize:9}}, xAxis:{type:'category',data:Array.from({length:12},(_,i)=>`${String(i+1).padStart(2,'0')}月`),axisLabel:{color:'#a8c8de',fontSize:9},axisLine:{lineStyle:{color:'#2c638d'}},axisTick:{show:false}}, yAxis:[{type:'value',min:0,max:35,axisLabel:{color:'#a3c5dd',fontSize:9},splitLine:{lineStyle:{color:'rgba(70,132,179,.3)',type:'dashed'}}},{type:'value',min:0,max:500,show:false}], series:[{name:'门诊量',type:'bar',barWidth:12,itemStyle:{color:'#19b9ff',borderRadius:[4,4,0,0]},data:[18,20,23,21,24,25,27,26,28,30,31,34]},{name:'住院量',type:'line',smooth:true,yAxisIndex:0,lineStyle:{color:'#8bdcff',width:2},symbolSize:4,data:[12,14,15,14,16,17,18,17,19,20,21,23]},{name:'医疗收入',type:'line',smooth:true,yAxisIndex:1,lineStyle:{color:'#4ee0ac',width:2},symbolSize:4,data:[260,280,310,295,325,345,370,360,385,395,410,430]}] })
const metrics = [
  {name:'平均住院日',value:'6.2天',pct:72,color:'#ffb64c'}, {name:'病床周转率',value:'92.6%',pct:92,color:'#29d9c4'},
  {name:'手术成功率',value:'99.2%',pct:99,color:'#a48bff'}, {name:'病房甲级率',value:'98.5%',pct:98,color:'#ffcc36'},
  {name:'院内感染发生率',value:'0.38%',pct:38,color:'#35c8ff'}, {name:'门诊预约到诊率',value:'94.8%',pct:95,color:'#50e0b3'},
  {name:'危重患者抢救成功率',value:'96.7%',pct:97,color:'#75baff'}, {name:'检查报告及时率',value:'98.1%',pct:98,color:'#f5a65b'},
  {name:'患者满意度',value:'97.3%',pct:97,color:'#a896ff'}, {name:'平均候诊时长',value:'18分钟',pct:63,color:'#4bd8ec'},
]
const alerts = [{level:'高风险预警',text:'急诊留观床位使用率超过预警阈值',time:'10:02',kind:'high'},{level:'中风险预警',text:'心内科病区床位使用率偏高',time:'09:48',kind:'mid'},{level:'中风险预警',text:'检验科部分项目报告时间延长',time:'09:36',kind:'mid'},{level:'高风险预警',text:'手术室 03 设备维护状态异常',time:'09:21',kind:'high'}]
const flow = {
  outpatient: [{seriesIndex:0,yMin:0,yMax:1100,color:'#25d9ff',duration:3.4},{seriesIndex:1,yMin:0,yMax:1100,color:'#ffd063',duration:4.2}],
  beds: [{seriesIndex:0,yMin:0,yMax:100,color:'#29ddff',duration:3.6}],
  trend: [{seriesIndex:1,yMin:0,yMax:35,color:'#a5e9ff',duration:4.6},{seriesIndex:2,yMin:0,yMax:500,color:'#57efbd',duration:5.4}],
}
const orbitalNodes = [
  { name:'急诊中心', metric:'急诊人次', value:'426' }, { name:'住院大楼', metric:'在院人数', value:'2386' },
  { name:'门诊综合楼', metric:'门诊人次', value:'3286' }, { name:'手术中心', metric:'台手术', value:'68' },
]
const rotation = ref(0)
const orbitalPoses = computed(() => {
  const frontIndex = ((1 - Math.round(rotation.value / 90)) % orbitalNodes.length + orbitalNodes.length) % orbitalNodes.length
  return orbitalNodes.map((node,index) => {
  const angle = (rotation.value + index * 90) * Math.PI / 180
  const depth = (Math.sin(angle) + 1) / 2
    return { ...node, left:`${50 + Math.cos(angle) * 39}%`, top:`${59 + Math.sin(angle) * 28}%`, scale:(.72 + depth * .5).toFixed(3), opacity:(.58 + depth * .42).toFixed(2), zIndex:Math.round(2 + depth * 8), front:index === frontIndex }
  })
})
let wave = 0
const liveTimer = setInterval(() => {
  wave += 1
  outpatient.value.series[0].data = [320,680,920,850,520,610,810,760,510].map((n,i) => Math.max(80, n + Math.round(Math.sin(wave * .7 + i) * 44)))
  outpatient.value.series[1].data = [80,110,140,120,105,115,145,132,98].map((n,i) => Math.max(25, n + Math.round(Math.cos(wave * .65 + i) * 12)))
  departmentFrame.value = (departmentFrame.value + 1) % deptPool.length
  trend.value.series[0].data = [18,20,23,21,24,25,27,26,28,30,31,34].map((n,i) => Math.max(7, Math.min(35, n + Math.round(Math.sin(wave * .55 + i * .7) * 3))))
  trend.value.series[1].data = [12,14,15,14,16,17,18,17,19,20,21,23].map((n,i) => Math.max(4, n + Math.round(Math.cos(wave * .48 + i * .55) * 1.5)))
  beds.value.series[0].data = [79,83,86,89,84,86,87].map((n,i) => Math.max(0, Math.min(100, n + Math.round(Math.sin(wave * .45 + i) * 2))))
}, 1800)
const rotationTimer = setInterval(() => { rotation.value = (rotation.value + .72) % 360 }, 50)
function enter() { loggedIn.value = true }
function fullscreen() { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.() }
onBeforeUnmount(() => clearInterval(liveTimer))
onBeforeUnmount(() => clearInterval(rotationTimer))
</script>

<template>
  <main class="screen" :class="`theme-${theme}`">
    <div class="bg-grid"></div><div class="hospital-bg"><div class="hospital-main"><span class="plus">＋</span><b>HOSPITAL</b><i></i><i></i><i></i></div><div class="hospital-wing left"></div><div class="hospital-wing right"></div><div class="road-glow"></div></div>
    <header class="topbar"><div class="clock">◷ &nbsp;{{ clock }}</div><div class="title"><span>智慧医院运营管理大屏</span></div><div class="actions"><button @click="theme = theme === 'blue' ? 'cyan' : 'blue'">主题色</button><span class="user">♟ &nbsp;wanjunshijie</span><button class="icon-btn" @click="loggedIn=!loggedIn" :title="loggedIn?'打开登录界面':'返回运营大屏'">{{ loggedIn ? '♙' : '⇥' }}</button><button class="icon-btn" @click="fullscreen" title="全屏">⛶</button></div></header>
    <section class="dashboard">
      <div class="left-col">
        <section class="panel"><h2>▣ &nbsp;门急诊运营分析</h2><div class="chart"><EChart :option="outpatient" :flow="flow.outpatient" /></div></section>
        <section class="panel"><h2>▥ &nbsp;科室业务量排行</h2><div class="chart"><EChart :option="departments" /></div></section>
        <section class="panel quality"><h2>▣ &nbsp;医疗质量与效率指标</h2><div class="metric-list"><div class="metric-track"><template v-for="copy in 2" :key="copy"><div v-for="(m,i) in metrics" :key="`${copy}-${m.name}`" class="metric"><div><span class="rank">{{ i+1 }}</span><span>{{ m.name }}</span><b>{{ m.value }}</b></div><i><em :style="{width:m.pct+'%',background:m.color}"></em></i></div></template></div></div></section>
      </div>
      <div class="center-col"><div class="kpis"><div class="kpi"><span class="kpi-icon">♧</span><div>今日门急诊人次<strong>8,562 <small>人次</small></strong></div></div><div class="kpi"><span class="kpi-icon">♟</span><div>当前住院人数<strong>2,386 <small>人</small></strong></div></div><div class="kpi"><span class="kpi-icon">¥</span><div>今日医疗收入<strong>386.5 <small>万元</small></strong></div></div><div class="kpi"><span class="kpi-icon">◔</span><div>床位使用率<strong>86.8 <small>%</small></strong></div></div></div>
        <div class="center-stage"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="hospital-model"><div class="model-tower"><span></span><span></span><span></span></div><div class="model-wing wing-a"></div><div class="model-wing wing-b"></div><div class="model-wing wing-c"></div><div class="model-base"></div><div class="model-glow"></div></div><div v-for="node in orbitalPoses" :key="node.name" class="node orbit-node" :class="{'node-front':node.front}" :style="{left:node.left,top:node.top,zIndex:node.zIndex,opacity:node.opacity,'--node-scale':node.scale}"><b>{{ node.value }}</b> {{ node.metric }}<small>{{ node.name }}</small></div></div>
        <section class="panel trend"><h2>⌁ &nbsp;医院综合运营趋势</h2><div class="chart"><EChart :option="trend" :flow="flow.trend" /></div></section>
      </div>
      <div class="right-col"><section class="panel"><h2>￥ &nbsp;医院收入结构分析</h2><div class="chart"><EChart :option="income" /></div></section><section class="panel"><h2>▣ &nbsp;床位资源运营分析</h2><div class="chart"><EChart :option="beds" :flow="flow.beds" /></div></section><section class="panel alerts"><h2>♧ &nbsp;运营异常预警</h2><div class="alert-list"><article v-for="a in alerts" :key="a.text" class="alert"><div><strong>【{{ a.level }}】</strong><p>{{ a.text }}</p><small>{{ a.time }}</small></div><span :class="a.kind">{{ a.kind==='high'?'高风险':'中风险' }}</span></article></div></section></div>
    </section>
    <Transition name="login"><div v-if="!loggedIn" class="login-overlay"><div class="login-building"><span>＋</span><b>HOSPITAL</b></div><div class="login-directions left"><span>Outpatient　➜</span><span>Radiology　➜</span><span>Parking　➜</span></div><div class="login-directions right">EMERGENCY　➜</div><form class="login-card" @submit.prevent="enter"><h2>系统登录</h2><label><input autocomplete="username" aria-label="用户名" placeholder="请输入用户名" /></label><label><input type="password" autocomplete="current-password" aria-label="密码" placeholder="请输入密码" /></label><div class="login-options"><span><input type="checkbox" checked /> 记住密码</span><a href="#" @click.prevent>忘记密码?</a></div><button class="login-submit">登录</button></form><div class="login-clock">◷ &nbsp;{{ clock }}</div></div></Transition>
  </main>
</template>
