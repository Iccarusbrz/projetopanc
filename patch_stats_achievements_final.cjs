const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// ── 1. Update QuizComponent to pass 'isPerfect' to onComplete ──
content = content.replace(
  'onClick={onComplete}',
  'onClick={() => onComplete(score === quizData.length)}'
);

// ── 2. Update handleQuizComplete to receive isPerfect and update XP/achievement ──
const oldHandleQuiz = `  const handleQuizComplete = () => {
    setShowQuiz(false);
    
    // Determine the next module to unlock`;

const newHandleQuiz = `  const handleQuizComplete = (isPerfect: boolean) => {
    setShowQuiz(false);
    
    if (isPerfect) {
      setPerfil((prev: any) => ({
        ...prev,
        hasPerfectQuiz: true,
        xp: prev.xp + 50 // Extra XP for perfect score!
      }));
    }

    // Determine the next module to unlock`;

content = content.replace(oldHandleQuiz, newHandleQuiz);

// ── 3. Polish Stats Cards visual style ──
// I want to make them look more "premium" as requested.
const oldStatsCard = `                    className="bg-white border-2 border-ink p-3 shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                  >
                    <div className="text-xl font-black text-ink">{stat.val}</div>
                    <div className="text-[9px] font-black uppercase text-terra-500 mb-2">{stat.label}</div>`;

const newStatsCard = `                    className="bg-white border-2 border-ink p-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-2xl font-black text-ink tracking-tight">{stat.val}</div>
                      <div className="w-2 h-2 rounded-full \${stat.color} animate-pulse"></div>
                    </div>
                    <div className="text-[10px] font-black uppercase text-terra-500 mb-3 tracking-wider">{stat.label}</div>`;

content = content.replace(oldStatsCard, newStatsCard);

fs.writeFileSync(filePath, content);
console.log('✅ Final Stats and Achievement polish applied!');
