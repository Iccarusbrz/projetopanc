const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// ── 1. Update perfil state initialization ──
content = content.replace(
  'hasPerfectQuiz: false,',
  '' // Clean up if it exists from a previous attempt (it shouldn't yet)
);
content = content.replace(
  'visitedRegions: [] as string[],',
  'visitedRegions: [] as string[],\n    hasPerfectQuiz: false,'
);

// ── 2. Update Achievements logic ──
const oldAchievements = /const achievements = \[([\s\S]+?)\];/;
const newAchievements = `const achievements = [
    { id: 'primeiro_broto', name: 'Primeiro Broto', desc: 'Completou o primeiro quiz', icon: <Sprout size={20} />, unlocked: quizzesCount >= 1 },
    { id: 'chef_roca', name: 'Chef da Roça', desc: 'Baixou 3 receitas', icon: <BookOpen size={20} />, unlocked: recipesCount >= 3 },
    { id: 'botanico_raiz', name: 'Botânico Raiz', desc: 'Acertou 100% em um quiz', icon: <Award size={20} />, unlocked: perfil.hasPerfectQuiz },
    { id: 'explorador', name: 'Explorador', desc: 'Visitou todas as regiões (5)', icon: <MapPin size={20} />, unlocked: regionsCount >= 5 },
    { id: 'farmaceutico', name: 'Farmacêutico de Quintal', desc: 'Completou módulo Segurança', icon: <ShieldCheck size={20} />, unlocked: (perfil.completedQuizzes || []).includes('seguranca') },
    { id: 'colecionador', name: 'Colecionador', desc: 'Descobriu 10 PANCs', icon: <Target size={20} />, unlocked: discoveredCount >= 10 },
    { id: 'mestre_quiz', name: 'Mestre dos Quizzes', desc: 'Completou 5 quizzes', icon: <Zap size={20} />, unlocked: quizzesCount >= 5 },
    { id: 'veterano', name: 'Veterano', desc: '30 dias no projeto', icon: <Calendar size={20} />, unlocked: daysSinceJoin >= 30 },
    { id: 'verificado', name: 'Identidade Verificada', desc: 'Perfil verificado', icon: <CheckCircle2 size={20} />, unlocked: perfil.isVerificado },
    { id: 'todas_pancs', name: 'Enciclopédia Viva', desc: 'Descobriu todas as PANCs', icon: <Award size={20} />, unlocked: discoveredCount >= totalPancs },
  ];`;

content = content.replace(oldAchievements, newAchievements);

// ── 3. Update Stats logic ──
const oldStats = /const stats = \[([\s\S]+?)\];/;
const newStats = `const stats = [
                  { label: 'PANCs descobertas', val: \`\${discoveredCount}/\${totalPancs}\`, pct: (discoveredCount/totalPancs)*100, color: 'bg-emerald-500' },
                  { label: 'Receitas experimentadas', val: recipesCount, pct: Math.min(100, recipesCount * 25), color: 'bg-orange-400' },
                  { label: 'Quizzes completados', val: quizzesCount, pct: Math.min(100, quizzesCount * 20), color: 'bg-blue-500' },
                  { label: 'Dias no projeto', val: daysSinceJoin, pct: Math.min(100, daysSinceJoin * 3.3), color: 'bg-pink-500' },
                  { label: 'Regiões visitadas', val: \`\${regionsCount}/5\`, pct: (regionsCount/5)*100, color: 'bg-purple-500' },
                  { label: 'XP total', val: perfil.xp, pct: Math.min(100, (perfil.xp/600)*100), color: 'bg-neon-green' },
                ];`;

content = content.replace(oldStats, newStats);

fs.writeFileSync(filePath, content);
console.log('✅ Stats and Achievements refined!');
