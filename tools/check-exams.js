/* Kiểm tra dữ liệu bài kiểm tra cuối chặng:  node tools/check-exams.js
   - mỗi câu có đề bài, đáp án, giải thích; trắc nghiệm có đúng 3 phương án sai, không trùng
   - câu ngữ pháp có ref trỏ tới bài ngữ pháp có thật
   - mọi trích dẫn „…“ trong giải thích phần đọc/nghe đều có trong bài đọc/lời thoại
   - phần nghe: mỗi câu trỏ tới một đoạn nghe có thật, mỗi đoạn có ít nhất một câu hỏi
   In ra mọi câu đã điền đáp án đúng để đọc lại (thêm --print). */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..');
var exams = [], grammarIds = {};
var DD = {
  addExam: function (x) { exams.push(x); },
  addGrammar: function (list) { (list || []).forEach(function (g) { grammarIds[g.id] = 1; }); },
  addLessons: function () {}, addExercises: function () {}, addDeck: function () {}, addDecks: function () {}
};
var ctx = vm.createContext({ DD: DD, window: { DD: DD }, console: console });
var html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
var re = /<script src="(data\/[^"]+)"><\/script>/g, m;
while ((m = re.exec(html))) {
  try { vm.runInContext(fs.readFileSync(path.join(root, m[1]), 'utf8'), ctx, { filename: m[1] }); }
  catch (e) { /* file dữ liệu từ vựng dùng hàm khác: bỏ qua */ }
}
var problems = [];
function P(tag, msg) { problems.push(tag + ': ' + msg); }
exams.forEach(function (x) {
  var n = 0, ls = x.sections.filter(function (s) { return s.text; })[0], text = ls ? ls.text.p.join(' ') : '';
  if (!text) P(x.id, 'thiếu bài đọc');
  x.sections.forEach(function (sec, si) {
    (sec.clips || []).forEach(function (cl, ci) {
      if (!sec.items.some(function (it) { return it.c === ci; })) P(x.id, 'đoạn nghe ' + (ci + 1) + ' chưa có câu hỏi');
      cl.lines.forEach(function (ln) { if (ln.v !== 'f' && ln.v !== 'm') P(x.id, 'đoạn nghe ' + (ci + 1) + ': v phải là f hoặc m'); });
    });
    sec.items.forEach(function (it) {
      var tag = x.id + ' #' + (++n);
      if (!it.q || !String(it.q).trim()) P(tag, 'thiếu đề bài');
      if (!it.x || !String(it.x).trim()) P(tag, 'thiếu giải thích');
      if (it.ref && !grammarIds[it.ref]) P(tag, 'ref không tồn tại: ' + it.ref);
      if (sec.id === 'gram' && !it.ref) P(tag, 'câu ngữ pháp chưa có ref');
      if (it.t === 'mc') {
        if (!it.o || it.o.length !== 3) P(tag, 'cần đúng 3 phương án sai');
        var all = [it.a].concat(it.o || []).map(function (s) { return String(s).toLowerCase().trim(); });
        if (all.some(function (s, i) { return all.indexOf(s) !== i; })) P(tag, 'phương án bị trùng');
      } else if (it.t === 'fill') {
        if (it.q.indexOf('___') < 0) P(tag, 'câu điền từ không có ___');
        if (!it.a || /\s/.test(String(it.a).trim())) P(tag, 'đáp án điền từ phải là một từ');
      } else if (it.t === 'tf') {
        if (typeof it.a !== 'boolean') P(tag, 'đáp án Richtig/Falsch phải là true/false');
      } else P(tag, 'loại câu không hợp lệ: ' + it.t);
      var src = null;
      if (sec.text) src = text;
      if (sec.clips) {
        if (typeof it.c !== 'number' || !sec.clips[it.c]) P(tag, 'c không trỏ tới đoạn nghe nào');
        else src = sec.clips[it.c].lines.map(function (l) { return l.t; }).join(' ');
      }
      if (src) {
        (it.x.match(/„([^“]+)“/g) || []).forEach(function (qt) {
          qt.slice(1, -1).split(/\s*…\s*/).forEach(function (frag) {
            frag = frag.replace(/\[[^\]]*\]\s*/g, '').replace(/^[\s.,]+|[\s.,]+$/g, '');
            if (frag.length >= 6 && src.indexOf(frag) < 0) P(tag, 'trích dẫn không có trong ' + (sec.clips ? 'lời thoại' : 'bài đọc') + ': ' + frag);
          });
        });
      }
      if (process.argv.indexOf('--print') > -1 && si < 2) {
        var parts = it.q.split('___').length > 2 ? String(it.a).split(/\s*…\s*/) : [it.a], out = it.q;
        parts.forEach(function (p) { out = out.replace('___', '[' + p + ']'); });
        console.log(tag + '  ' + (it.q.indexOf('___') < 0 ? it.q + ' → [' + it.a + ']' : out) + (it.o ? '   ✗ ' + it.o.join(' | ') : ''));
      }
    });
  });
  console.log(x.id + ': ' + n + ' câu · ' + x.minutes + ' phút');
});
console.log(problems.length ? '\n' + problems.length + ' lỗi:\n- ' + problems.join('\n- ') : '\nKhông có lỗi.');
process.exit(problems.length ? 1 : 0);
