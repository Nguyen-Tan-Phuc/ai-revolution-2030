import { factionMeta, policies, statMeta } from '../data/policies.js';
import { socialEvents } from '../data/events.js';

const STORAGE_KEY = 'ai-revolution-2030-state';
export const MAX_TURNS = 8;
export const START_YEAR = 2030;

export const initialStats = {
  productivity: 48,
  wealthGap: 46,
  happiness: 52,
  budget: 58,
  revolutionRisk: 38,
  aiControl: 32,
  surplusPeople: 58,
  alienation: 54,
  socialConsciousness: 42,
};

export const initialFactions = {
  workersUnion: 60,
  aiCorporations: 80,
  government: 55,
  publicMovement: 40,
};

export const createInitialGameState = () => ({
  turn: 0,
  stats: initialStats,
  factions: initialFactions,
  history: [
    {
      turn: 0,
      year: START_YEAR,
      policy: 'Điều Kiện Khởi Đầu',
      consequence:
        'Năm 2030, AI tạo sinh đã hoàn thiện, chi phí sản xuất giảm gần bằng 0 và mâu thuẫn sở hữu bắt đầu bùng phát.',
      news:
        'Các tập đoàn AI kiểm soát phần lớn hạ tầng trí tuệ máy. Luật sư, kế toán, lập trình viên và nhà văn mất việc bắt đầu xuống đường.',
      stats: initialStats,
      factions: initialFactions,
    },
  ],
  lastMessage: 'Nền cộng hòa bước vào năm 2030 với hy vọng bất ổn và mâu thuẫn sở hữu chưa được giải quyết.',
  lastNews:
    'Các tập đoàn AI kiểm soát phần lớn hạ tầng trí tuệ máy. Luật sư, kế toán, lập trình viên và nhà văn mất việc bắt đầu xuống đường.',
  lastPolicyId: null,
  pendingEventId: null,
  resolvedEvents: [],
  isComplete: false,
});

export const getYearForTurn = (turn) => START_YEAR + turn;
export const clampStat = (value) => Math.min(100, Math.max(0, value));

const normalizeStats = (stats = {}) =>
  Object.keys(initialStats).reduce((acc, key) => {
    acc[key] = typeof stats[key] === 'number' ? clampStat(stats[key]) : initialStats[key];
    return acc;
  }, {});

const normalizeFactions = (factions = {}) =>
  Object.keys(initialFactions).reduce((acc, key) => {
    acc[key] = typeof factions[key] === 'number' ? clampStat(factions[key]) : initialFactions[key];
    return acc;
  }, {});

export const normalizeGameState = (state) => {
  const fresh = createInitialGameState();
  const normalized = {
    ...fresh,
    ...state,
    stats: normalizeStats(state?.stats),
    factions: normalizeFactions(state?.factions),
    history: Array.isArray(state?.history) && state.history.length ? state.history : fresh.history,
    resolvedEvents: Array.isArray(state?.resolvedEvents) ? state.resolvedEvents : [],
  };

  return {
    ...normalized,
    history: normalized.history.map((entry) => ({
      ...entry,
      year: entry.year ?? getYearForTurn(entry.turn ?? 0),
      news: entry.news ?? entry.consequence,
      stats: normalizeStats(entry.stats),
      factions: normalizeFactions(entry.factions ?? normalized.factions),
    })),
  };
};

export const getSavedGame = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? normalizeGameState(JSON.parse(saved)) : createInitialGameState();
  } catch {
    return createInitialGameState();
  }
};

export const saveGame = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeGameState(state)));
};

export const resetGame = () => {
  const freshState = createInitialGameState();
  saveGame(freshState);
  return freshState;
};

const applyEffectsToStats = (stats, effects = {}) => {
  const nextStats = Object.keys(initialStats).reduce((acc, key) => {
    acc[key] = clampStat(stats[key] + (effects[key] || 0));
    return acc;
  }, {});

  if (nextStats.wealthGap > 70) {
    nextStats.alienation = clampStat(nextStats.alienation + 5);
    nextStats.socialConsciousness = clampStat(nextStats.socialConsciousness + 4);
  }
  if (nextStats.aiControl < 30) {
    nextStats.alienation = clampStat(nextStats.alienation + 6);
  }
  if (nextStats.alienation > 80) {
    nextStats.happiness = clampStat(nextStats.happiness - 7);
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 8);
  }
  if (nextStats.socialConsciousness > 70 && nextStats.wealthGap > 70) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 10);
  }
  if (nextStats.socialConsciousness > 70 && nextStats.happiness > 65) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk - 6);
  }
  if (nextStats.surplusPeople > 70) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 6);
  }
  if (nextStats.wealthGap > 75 && nextStats.happiness < 45) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 6);
  }
  if (nextStats.budget < 25 && nextStats.happiness < 40) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 5);
  }

  return nextStats;
};

const applyFactionEffects = (factions, effects = {}) =>
  Object.keys(initialFactions).reduce((acc, key) => {
    acc[key] = clampStat(factions[key] + (effects[key] || 0));
    return acc;
  }, {});

export const getPendingEvent = (state) =>
  socialEvents.find((event) => event.id === state.pendingEventId) || null;

const getEventForTurn = (turn, resolvedEvents) =>
  socialEvents.find((event) => event.triggerTurn === turn && !resolvedEvents.includes(event.id));

export const applyPolicy = (state, policyId) => {
  const currentState = normalizeGameState(state);
  const policy = policies.find((item) => item.id === policyId);
  if (!policy || currentState.isComplete || currentState.pendingEventId) return currentState;

  let nextStats = applyEffectsToStats(currentState.stats, policy.effects);
  let nextFactions = applyFactionEffects(currentState.factions, policy.factionEffects);
  const nextTurn = currentState.turn + 1;

  // Trấn áp làm giảm nổi dậy trước mắt, nhưng hạnh phúc thấp khiến áp lực tích tụ trở lại.
  if (policy.id === 'repression' && nextStats.happiness < 35) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 7);
  }

  if (nextFactions.publicMovement > 80 && nextStats.revolutionRisk > 70) {
    nextStats.revolutionRisk = clampStat(nextStats.revolutionRisk + 8);
  }

  const event = nextTurn % 2 === 0 ? getEventForTurn(nextTurn, currentState.resolvedEvents) : null;
  const nextHistory = [
    ...currentState.history,
    {
      turn: nextTurn,
      year: getYearForTurn(nextTurn),
      policy: policy.title,
      consequence: policy.consequence,
      news: policy.news,
      stats: nextStats,
      factions: nextFactions,
    },
  ];

  const nextState = {
    ...currentState,
    turn: nextTurn,
    stats: nextStats,
    factions: nextFactions,
    history: nextHistory,
    lastMessage: policy.consequence,
    lastNews: policy.news,
    lastPolicyId: policy.id,
    pendingEventId: event?.id || null,
    isComplete: nextTurn >= MAX_TURNS && !event,
  };

  saveGame(nextState);
  return nextState;
};

export const resolveEventChoice = (state, eventId, choiceId) => {
  const currentState = normalizeGameState(state);
  const event = socialEvents.find((item) => item.id === eventId);
  const choice = event?.choices.find((item) => item.id === choiceId);
  if (!event || !choice) return currentState;

  const nextStats = applyEffectsToStats(currentState.stats, choice.effects);
  const nextFactions = applyFactionEffects(currentState.factions, choice.factionEffects);
  const news = `BẢN TIN 20:30: ${choice.result}`;
  const nextState = {
    ...currentState,
    stats: nextStats,
    factions: nextFactions,
    history: [
      ...currentState.history,
      {
        turn: currentState.turn,
        year: getYearForTurn(currentState.turn),
        policy: `Sự kiện: ${event.title}`,
        consequence: choice.result,
        news,
        stats: nextStats,
        factions: nextFactions,
      },
    ],
    lastMessage: choice.result,
    lastNews: news,
    pendingEventId: null,
    resolvedEvents: [...new Set([...currentState.resolvedEvents, event.id])],
    isComplete: currentState.turn >= MAX_TURNS,
  };

  saveGame(nextState);
  return nextState;
};

const getPathway = (stats, factions) => {
  if (stats.socialConsciousness >= 70 && stats.happiness >= 60 && stats.revolutionRisk < 65) {
    return {
      key: 'peaceful-reform',
      label: 'Peaceful Reform',
      description: 'Đây là con đường cải cách hòa bình: ý thức xã hội cao, đời sống còn ổn định và mâu thuẫn được thể chế hóa thành cải cách.',
    };
  }
  if (stats.revolutionRisk >= 78 || (stats.revolutionRisk > 70 && stats.wealthGap > 70 && factions.publicMovement > 80)) {
    return {
      key: 'violent-revolution',
      label: 'Violent Revolution',
      description: 'Đây là con đường cách mạng xã hội mang tính bùng nổ: mâu thuẫn tích tụ vượt khỏi khả năng cải cách ôn hòa.',
    };
  }
  return {
    key: 'contested-transition',
    label: 'Contested Transition',
    description: 'Đây là giai đoạn chuyển biến giằng co: cải cách, phản kháng và quyền sở hữu AI chưa ngã ngũ hoàn toàn.',
  };
};

export const getEnding = (stats, factions = initialFactions) => {
  const pathway = getPathway(stats, factions);

  if (stats.aiControl > 80 && stats.happiness > 85 && stats.wealthGap < 20 && stats.alienation < 20) {
    return {
      title: 'Post-Scarcity Society',
      classification: 'Hậu khan hiếm',
      pathway,
      tone: 'Lao động không còn là điều kiện sinh tồn bắt buộc.',
      cause:
        'AI được xã hội kiểm soát ở mức rất cao, lợi ích được phân phối rộng, chênh lệch thấp và tha hóa gần như bị triệt tiêu.',
      description:
        'AI tạo ra nguồn lực gần như vô hạn. Con người tập trung vào sáng tạo, nghiên cứu và phát triển bản thân.',
      academicConclusion:
        'Đây là giả thuyết về một hình thái xã hội hậu khan hiếm, nơi lực lượng sản xuất AI đạt trình độ rất cao và lợi ích được phân phối rộng rãi.',
    };
  }

  if (stats.happiness <= 24 && stats.budget <= 24 && stats.revolutionRisk >= 70) {
    return {
      title: 'Sụp Đổ Văn Minh',
      classification: 'Sụp đổ văn minh',
      pathway,
      tone: 'Trật tự cũ tan vỡ mà chưa có hình thái mới đủ sức thay thế.',
      cause:
        'Bất bình đẳng, ngân sách cạn kiệt, nhóm người thừa thãi gia tăng, tha hóa lan rộng và nguy cơ cách mạng vượt khỏi năng lực kiểm soát.',
      description:
        'Dịch vụ công thất bại, nổi dậy làm nhà nước phân mảnh, còn các hệ thống tự trị tiếp tục sản xuất cho những thể chế đã mất tính chính danh.',
      academicConclusion:
        'Đây là kịch bản mâu thuẫn giữa lực lượng sản xuất AI và quan hệ sở hữu cũ không được giải quyết. Bất bình đẳng, thất nghiệp, tha hóa và bất ổn chính trị tích tụ đến mức làm tan rã trật tự xã hội.',
    };
  }

  if (pathway.key === 'violent-revolution') {
    return {
      title: 'Cách Mạng Xã Hội',
      classification: 'Cách mạng xã hội',
      pathway,
      tone: 'Mâu thuẫn trở thành lịch sử công khai.',
      cause:
        'Nguy cơ cách mạng tăng cao vì quyền sở hữu AI vẫn tập trung, trong khi quần chúng nhân dân và phong trào công cộng đã đủ mạnh.',
      description:
        'Công dân, công đoàn và tầng lớp trí thức bị thay thế lật đổ thỏa hiệp đã để sở hữu tư nhân AI thống trị đời sống xã hội.',
      academicConclusion:
        'Đây là thời điểm quan hệ sản xuất cũ bị thách thức trực tiếp. Quần chúng nhân dân trở thành chủ thể lịch sử, biến mâu thuẫn kinh tế thành cách mạng xã hội.',
    };
  }

  if (stats.aiControl >= 70 && stats.wealthGap <= 35 && stats.happiness >= 65) {
    return {
      title: 'Chủ Nghĩa Xã Hội AI',
      classification: 'Thay đổi hình thái kinh tế - xã hội',
      pathway,
      tone: 'Thặng dư AI được xã hội hóa.',
      cause:
        'Xã hội kiểm soát được hạ tầng AI, giảm chênh lệch giàu nghèo và chuyển năng suất máy móc thành phúc lợi chung.',
      description:
        'AI trở thành hạ tầng công. Năng suất phục vụ y tế, giáo dục, nhà ở và thời gian tự do thay vì tích lũy cho một thiểu số.',
      academicConclusion:
        'Đây là kịch bản xã hội điều chỉnh quan hệ sản xuất để phù hợp với lực lượng sản xuất AI. Quyền kiểm soát AI được xã hội hóa, lợi ích sản xuất được phân phối rộng rãi hơn.',
    };
  }

  if (stats.productivity >= 76 && stats.wealthGap >= 72) {
    return {
      title: 'Chủ Nghĩa Tư Bản AI',
      classification: 'Tư bản AI cực đoan',
      pathway,
      tone: 'Nền kinh tế tăng tốc lên cao và co lại vào tay số ít.',
      cause:
        'Tăng trưởng được tối đa hóa nhưng quyền sở hữu AI vẫn tập trung, khiến của cải, truyền thông và quyền lực dồn về các tập đoàn.',
      description:
        'Sản lượng quốc gia ngoạn mục, nhưng quyền sở hữu tập trung vào một tầng lớp AI nhỏ, còn đa số sống dựa trên các nhượng bộ bấp bênh.',
      academicConclusion:
        'Đây không phải sự giải phóng đầy đủ sức sản xuất mà là sự kéo dài quan hệ sở hữu cũ trong điều kiện AI cực mạnh. Tha hóa và mâu thuẫn xã hội tiếp tục bị nén lại.',
    };
  }

  return {
    title: pathway.key === 'peaceful-reform' ? 'Cải Cách Hòa Bình' : 'Tương Lai Cân Bằng',
    classification: pathway.key === 'peaceful-reform' ? 'Cải cách' : 'Cân bằng cải cách',
    pathway,
    tone: pathway.key === 'peaceful-reform' ? 'Mâu thuẫn được chuyển hóa thành cải cách thể chế.' : 'Một thỏa hiệp mong manh vẫn sống sót.',
    cause:
      'Cải cách phân phối, kiểm soát AI, ý thức xã hội và ổn định đời sống giữ các mâu thuẫn dưới ngưỡng bùng nổ.',
    description:
      'Không mâu thuẫn nào biến mất, nhưng chính sách công giữ năng suất, chính danh, phúc lợi và kiểm soát trong trạng thái có thể vận hành.',
    academicConclusion:
      'Đây là kịch bản cải cách thành công một phần. Quan hệ sản xuất được điều chỉnh vừa đủ để tránh sụp đổ, nhưng hình thái xã hội mới vẫn chưa hoàn toàn định hình.',
  };
};

export const chartDataFromHistory = (history) =>
  history.map((entry) => ({
    turn: entry.turn,
    year: entry.year ?? getYearForTurn(entry.turn),
    ...entry.stats,
  }));

export const getStatEntries = (stats) =>
  Object.entries(statMeta).map(([key, meta]) => ({
    key,
    value: stats[key],
    ...meta,
  }));

export const getFactionEntries = (factions) =>
  Object.entries(factionMeta).map(([key, meta]) => ({
    key,
    value: factions[key],
    ...meta,
  }));
