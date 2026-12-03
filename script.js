class Student {
  constructor(id, name, grades, attendance) {
    this.id = id;
    this.name = name;
    this.grades = grades;
    this.attendance = attendance;
  }

  getAverage() {
    return this.grades.reduce((a, b) => a + b, 0) / this.grades.length;
  }

  getGrade() {
    const av = this.getAverage();
    if (av >= 90) return 'A';
    else if (av >= 80) return 'B';
    else if (av >= 70) return 'C';
    else if (av >= 60) return 'D';
    else return 'F';
  }

  getFinalResult() {
    if (this.getAverage() >= 50 && this.attendance >= 75) return 'ناجح';
    else return 'يحتاج مراجعة';
  }
}

const studentsList = [
  new Student(1, 'مريم', [94, 91, 93], 97),
  new Student(2, 'كريم', [84, 79, 83], 89),
  new Student(3, 'ياسمين', [73, 70, 75], 91),
  new Student(4, 'عمر', [47, 45, 46], 86),
  new Student(5, 'سلمى', [64, 61, 63], 82),
  new Student(6, 'محمود', [42, 40, 44], 78),
  new Student(7, 'نور', [28, 34, 31], 68)
];

const allListEl = document.getElementById('all-list');
studentsList.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `ID: ${s.id} | ${s.name} | متوسط: ${s.getAverage().toFixed(2)} | تقدير: ${s.getGrade()} | نتيجة: ${s.getFinalResult()}`;
  allListEl.appendChild(li);
});

const failedStudents = studentsList.filter(s => {
  const a = s.getAverage();
  return a >= 40 && a <= 49;
});
document.getElementById('failed-names').textContent = failedStudents.length > 0
  ? failedStudents.map(s => s.name).join('، ')
  : 'لا يوجد طلاب متعثرون';

const afterRafa = failedStudents.map(s => {
  const ng = s.grades.map(g => Math.min(100, g + 5));
  return new Student(s.id, s.name, ng, s.attendance);
});

const rafaListEl = document.getElementById('rafa-list');
afterRafa.forEach(s => {
  const li = document.createElement('li');
  li.textContent = `${s.name} | المتوسط الجديد: ${s.getAverage().toFixed(2)} | التقدير الجديد: ${s.getGrade()} | الحالة: ${s.getFinalResult()}`;
  rafaListEl.appendChild(li);
});

const updatedStudentsList = studentsList.map(original => {
  const adjusted = afterRafa.find(f => f.id === original.id);
  return adjusted ? adjusted : original;
});

const totalGeneralSum = updatedStudentsList.reduce((acc, s) => acc + s.getAverage(), 0);
const finalGeneralAvg = totalGeneralSum / updatedStudentsList.length;

document.getElementById('final-avg-text').textContent = `المتوسط العام لجميع الطلاب بعد التعديل: ${finalGeneralAvg.toFixed(2)}`;