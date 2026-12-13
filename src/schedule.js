// 课程提醒核心逻辑
// 数据本该来自接口，这一版先用写死的样例数据

const COURSES = [
  { start: '08:00', name: '数据结构', place: 'A301' },
  { start: '10:00', name: '操作系统', place: 'B205' },
  { start: '14:00', name: '计算机网络', place: 'A108' },
  { start: '16:00', name: '软件工程', place: 'C402' },
  { start: '19:00', name: '中国电影史（选修）', place: 'D101' },
];

const REMIND_BEFORE_MINUTES = 15;

function parseTime(text) {
  const parts = text.split(':');
  return Number(parts[0]) * 60 + Number(parts[1]);
}

function nextReminder(course, nowMinutes) {
  const start = parseTime(course.start);
  const diff = start - nowMinutes;
  if (diff < 0) {
    return '已结束';
  }
  if (diff <= REMIND_BEFORE_MINUTES) {
    return '马上上课';
  }
  return '还有 ' + diff + ' 分钟';
}

function render() {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const visible = COURSES.slice(0, MAX_COURSES);
  const tbody = document.getElementById('course-list');

  visible.forEach(function (course) {
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td>' + course.start + '</td>' +
      '<td>' + course.name + '</td>' +
      '<td>' + course.place + '</td>' +
      '<td class="remind">' + nextReminder(course, nowMinutes) + '</td>';
    tbody.appendChild(tr);
  });

  document.getElementById('summary').textContent =
    '共 ' + COURSES.length + ' 门课，当前展示 ' + visible.length + ' 门';
}

render();