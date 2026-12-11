const $ = (s) => document.querySelector(s);
const moods = document.querySelectorAll('.mood button');
let mood = '';

moods.forEach((b) => b.addEventListener('click', () => {
  moods.forEach((x) => x.setAttribute('aria-pressed', x === b));
  mood = b.textContent;
}));

$('#simpan').addEventListener('click', () => {
  const teks = $('#cerita').value.trim();
  if (!teks) {
    $('#status').textContent = 'Tulis ceritamu dulu, ya.';
    return;
  }
  const li = document.createElement('li');
  const jam = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  li.textContent = `${jam}${mood ? ', merasa ' + mood.toLowerCase() : ''}\n${teks}`;
  $('#daftar').prepend(li);
  $('#cerita').value = '';
  $('#status').textContent = 'Tersimpan. Terima kasih sudah bercerita.';
});

let timer = null;
$('#mulai').addEventListener('click', () => {
  const bulat = $('#lingkaran');
  if (timer) {
    clearInterval(timer);
    timer = null;
    bulat.className = '';
    bulat.textContent = 'Siap';
    $('#mulai').textContent = 'Mulai';
    return;
  }
  let tarik = false;
  const ganti = () => {
    tarik = !tarik;
    bulat.classList.toggle('besar', tarik);
    bulat.textContent = tarik ? 'Tarik napas' : 'Buang napas';
  };
  ganti();
  timer = setInterval(ganti, 4000);
  $('#mulai').textContent = 'Berhenti';
});
