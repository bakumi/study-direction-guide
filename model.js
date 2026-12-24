const criteria = ['Писать программы','Анализировать данные','Улучшать процессы','Создавать визуальные образы','Работать с людьми'];
const profiles = [
  ['Прикладная информатика',[3,4,3,1,2],'Проектирование информационных систем'],
  ['Программная инженерия',[4,2,2,1,1],'Архитектура и тестирование программ'],
  ['Бизнес-информатика',[2,3,4,1,4],'Моделирование процессов организации'],
  ['Дизайн',[0,1,1,4,3],'Композиция и типографика'],
  ['Экономика',[1,4,3,2,2],'Статистика и эконометрика']
];
function rank(values) {
  if (values.length !== criteria.length || values.some(x => !Number.isInteger(x) || x < 0 || x > 4))
    throw new RangeError('Нужно пять целых оценок от 0 до 4');
  const limit = 4 * values.reduce((a,b) => a+b,0);
  if (!limit) return [];
  return profiles.map(([name,weights,topic]) => {
    const parts = weights.map((k,i) => k * values[i]);
    const score = parts.reduce((a,b) => a+b,0);
    return {name,topic,parts,score,limit,percent:Math.round(1000*score/limit)/10};
  }).sort((a,b) => b.score-a.score);
}
if (typeof module !== 'undefined') module.exports = {rank};

