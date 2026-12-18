document.querySelector('.year').textContent = new Date().getFullYear();
$(function () {
  $('button.btn').on('click', function () {
    window.print();
  });
});

function ageOn(birth, today) {
  const [year, month, day] = birth.split('-').map(Number);
  const m = today.getMonth() + 1;
  const beforeBirthday = m < month || (m === month && today.getDate() < day);
  return today.getFullYear() - year - Number(beforeBirthday);
}
const ageField = document.getElementById('age');
if (ageField) {
  const birth = document.querySelector('time[datetime]').dateTime;
  ageField.textContent = ageOn(birth, new Date()) + ' years';
}
