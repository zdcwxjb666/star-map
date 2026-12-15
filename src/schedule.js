// 课程提醒核心逻辑
// 数据本该来自接口，这一版先用写死的样例数据

const COURSES = [
  { start: '08:00', name: '数据结构', place: 'A301' },
  { start: '10:00', name: '操作系统', place: 'B205' },
  { start: '14:00', name: '计算机网络', place: 'A108' },
  { start: '16:00', name: '软件工程', place: 'C402' },
  { start: '19:00', name: '中国电影史（选修）', place: 'D101' },
];


function parseTime(text) {
  const parts = text.split(':');
  return Number(parts[0]) * 60 + Number(parts[1]);
}

/**
 * 计算某门课此刻应该显示的提醒文案。
 *
 * @param {{start: string, name: string, place: string}} course 课程对象
 * @param {number} nowMinutes 当前时刻，换算成"今天第几分钟"
 * @returns {string} '已结束' | '马上上课' | '还有 N 分钟' | '时间待定'
 */
function nextReminderText(course, nowMinutes) {
  if (!course.start) {
    return '时间待定';
  }
  const start = parseTime(course.start);
  const diff = start - nowMinutes;
  if (diff < 0) {
    return '已结束';
  }
  if (diff <= REMIND_BEFORE_MINUTES) {
    return '马上上课';
  }
  return `还有 ${diff} 分钟`;
}

function render() {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  // 课表页一屏只放得下 MAX_COURSES 门课，其余课程滚动查看（见需求文档）
  const visible = COURSES.slice(0, MAX_COURSES);
  const tbody = document.getElementById('course-list');

  visible.forEach((course) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${course.start}</td>
      <td>${course.name}</td>
      <td>${course.place}</td>
      <td class="remind">${nextReminderText(course, nowMinutes)}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('summary').textContent =
    `共 ${COURSES.length} 门课，当前展示 ${visible.length} 门`;
}


render();