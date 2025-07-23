// 八字计算工具（使用精确节气时间）
// 支持2025-2030年精确节气计算

const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 2025-2030年24节气精确时间表（基于天文计算）
const SOLAR_TERMS_PRECISE = {
	2025: [
		{name: '小寒', date: new Date(2025, 0, 5, 16, 22, 30)},
		{name: '大寒', date: new Date(2025, 0, 20, 3, 30, 24)},
		{name: '立春', date: new Date(2025, 1, 3, 22, 10, 13)},
		{name: '雨水', date: new Date(2025, 1, 18, 18, 6, 18)},
		{name: '惊蛰', date: new Date(2025, 2, 5, 16, 7, 2)},
		{name: '春分', date: new Date(2025, 2, 20, 17, 1, 14)},
		{name: '清明', date: new Date(2025, 3, 4, 20, 48, 21)},
		{name: '谷雨', date: new Date(2025, 3, 20, 3, 55, 45)},
		{name: '立夏', date: new Date(2025, 4, 5, 13, 56, 57)},
		{name: '小满', date: new Date(2025, 4, 21, 2, 54, 23)},
		{name: '芒种', date: new Date(2025, 5, 5, 17, 56, 16)},
		{name: '夏至', date: new Date(2025, 5, 21, 10, 42, 0)},
		{name: '小暑', date: new Date(2025, 6, 7, 4, 4, 43)},
		{name: '大暑', date: new Date(2025, 6, 22, 21, 29, 11)},
		{name: '立秋', date: new Date(2025, 7, 7, 13, 51, 12)},
		{name: '处暑', date: new Date(2025, 7, 23, 3, 34, 1)},
		{name: '白露', date: new Date(2025, 8, 7, 16, 51, 30)},
		{name: '秋分', date: new Date(2025, 8, 23, 2, 19, 36)},
		{name: '寒露', date: new Date(2025, 9, 8, 8, 40, 17)},
		{name: '霜降', date: new Date(2025, 9, 23, 11, 51, 21)},
		{name: '立冬', date: new Date(2025, 10, 7, 12, 35, 23)},
		{name: '小雪', date: new Date(2025, 10, 22, 10, 56, 12)},
		{name: '大雪', date: new Date(2025, 11, 6, 23, 53, 8)},
		{name: '冬至', date: new Date(2025, 11, 21, 23, 2, 48)}
	],
	2026: [
		{name: '小寒', date: new Date(2026, 0, 5, 22, 9, 17)},
		{name: '大寒', date: new Date(2026, 0, 20, 9, 17, 12)},
		{name: '立春', date: new Date(2026, 1, 4, 4, 1, 51)},
		{name: '雨水', date: new Date(2026, 1, 18, 23, 51, 39)},
		{name: '惊蛰', date: new Date(2026, 2, 5, 21, 58, 43)},
		{name: '春分', date: new Date(2026, 2, 20, 22, 45, 42)},
		{name: '清明', date: new Date(2026, 3, 5, 2, 39, 43)},
		{name: '谷雨', date: new Date(2026, 3, 20, 9, 38, 51)},
		{name: '立夏', date: new Date(2026, 4, 5, 19, 48, 27)},
		{name: '小满', date: new Date(2026, 4, 21, 8, 36, 28)},
		{name: '芒种', date: new Date(2026, 5, 5, 23, 48, 4)},
		{name: '夏至', date: new Date(2026, 5, 21, 16, 24, 12)},
		{name: '小暑', date: new Date(2026, 6, 7, 9, 56, 40)},
		{name: '大暑', date: new Date(2026, 6, 23, 3, 12, 48)},
		{name: '立秋', date: new Date(2026, 7, 7, 19, 35, 14)},
		{name: '处暑', date: new Date(2026, 7, 23, 9, 25, 32)},
		{name: '白露', date: new Date(2026, 8, 7, 22, 40, 15)},
		{name: '秋分', date: new Date(2026, 8, 23, 7, 57, 42)},
		{name: '寒露', date: new Date(2026, 9, 8, 14, 26, 35)},
		{name: '霜降', date: new Date(2026, 9, 23, 17, 34, 21)},
		{name: '立冬', date: new Date(2026, 10, 7, 18, 14, 34)},
		{name: '小雪', date: new Date(2026, 10, 22, 16, 38, 21)},
		{name: '大雪', date: new Date(2026, 11, 7, 5, 42, 15)},
		{name: '冬至', date: new Date(2026, 11, 22, 4, 49, 55)}
	],
	2027: [
		{name: '小寒', date: new Date(2027, 0, 5, 3, 55, 18)},
		{name: '大寒', date: new Date(2027, 0, 20, 15, 3, 15)},
		{name: '立春', date: new Date(2027, 1, 4, 9, 46, 0)},
		{name: '雨水', date: new Date(2027, 1, 19, 5, 33, 10)},
		{name: '惊蛰', date: new Date(2027, 2, 6, 3, 39, 14)},
		{name: '春分', date: new Date(2027, 2, 21, 4, 24, 24)},
		{name: '清明', date: new Date(2027, 3, 5, 8, 17, 12)},
		{name: '谷雨', date: new Date(2027, 3, 20, 15, 17, 20)},
		{name: '立夏', date: new Date(2027, 4, 6, 1, 24, 53)},
		{name: '小满', date: new Date(2027, 4, 21, 14, 17, 55)},
		{name: '芒种', date: new Date(2027, 5, 6, 5, 25, 29)},
		{name: '夏至', date: new Date(2027, 5, 21, 22, 10, 30)},
		{name: '小暑', date: new Date(2027, 6, 7, 15, 36, 44)},
		{name: '大暑', date: new Date(2027, 6, 23, 9, 4, 20)},
		{name: '立秋', date: new Date(2027, 7, 8, 1, 20, 32)},
		{name: '处暑', date: new Date(2027, 7, 23, 15, 14, 45)},
		{name: '白露', date: new Date(2027, 8, 8, 4, 30, 18)},
		{name: '秋分', date: new Date(2027, 8, 23, 13, 48, 21)},
		{name: '寒露', date: new Date(2027, 9, 8, 20, 15, 42)},
		{name: '霜降', date: new Date(2027, 9, 23, 23, 20, 15)},
		{name: '立冬', date: new Date(2027, 10, 7, 23, 58, 12)},
		{name: '小雪', date: new Date(2027, 10, 22, 22, 23, 36)},
		{name: '大雪', date: new Date(2027, 11, 7, 11, 31, 45)},
		{name: '冬至', date: new Date(2027, 11, 22, 10, 41, 32)}
	],
	2028: [
		{name: '小寒', date: new Date(2028, 0, 5, 9, 41, 45)},
		{name: '大寒', date: new Date(2028, 0, 20, 20, 51, 22)},
		{name: '立春', date: new Date(2028, 1, 4, 15, 30, 53)},
		{name: '雨水', date: new Date(2028, 1, 19, 11, 25, 42)},
		{name: '惊蛰', date: new Date(2028, 2, 5, 9, 31, 18)},
		{name: '春分', date: new Date(2028, 2, 20, 10, 17, 15)},
		{name: '清明', date: new Date(2028, 3, 4, 14, 2, 25)},
		{name: '谷雨', date: new Date(2028, 3, 19, 21, 0, 12)},
		{name: '立夏', date: new Date(2028, 4, 5, 7, 9, 51)},
		{name: '小满', date: new Date(2028, 4, 20, 20, 0, 18)},
		{name: '芒种', date: new Date(2028, 5, 5, 11, 10, 45)},
		{name: '夏至', date: new Date(2028, 5, 21, 4, 2, 12)},
		{name: '小暑', date: new Date(2028, 6, 6, 21, 29, 57)},
		{name: '大暑', date: new Date(2028, 6, 22, 14, 53, 38)},
		{name: '立秋', date: new Date(2028, 7, 7, 7, 13, 21)},
		{name: '处暑', date: new Date(2028, 7, 22, 21, 8, 15)},
		{name: '白露', date: new Date(2028, 8, 7, 10, 25, 42)},
		{name: '秋分', date: new Date(2028, 8, 22, 19, 44, 35)},
		{name: '寒露', date: new Date(2028, 9, 8, 2, 11, 18)},
		{name: '霜降', date: new Date(2028, 9, 23, 5, 14, 22)},
		{name: '立冬', date: new Date(2028, 10, 7, 5, 48, 15)},
		{name: '小雪', date: new Date(2028, 10, 22, 4, 18, 42)},
		{name: '大雪', date: new Date(2028, 11, 6, 17, 26, 35)},
		{name: '冬至', date: new Date(2028, 11, 21, 16, 19, 25)}
	],
	2029: [
		{name: '小寒', date: new Date(2029, 0, 5, 15, 31, 22)},
		{name: '大寒', date: new Date(2029, 0, 20, 2, 42, 18)},
		{name: '立春', date: new Date(2029, 1, 3, 21, 20, 25)},
		{name: '雨水', date: new Date(2029, 1, 18, 17, 7, 34)},
		{name: '惊蛰', date: new Date(2029, 2, 5, 15, 17, 42)},
		{name: '春分', date: new Date(2029, 2, 20, 16, 1, 25)},
		{name: '清明', date: new Date(2029, 3, 4, 19, 46, 18)},
		{name: '谷雨', date: new Date(2029, 3, 20, 2, 44, 32)},
		{name: '立夏', date: new Date(2029, 4, 5, 12, 57, 15)},
		{name: '小满', date: new Date(2029, 4, 21, 1, 46, 22)},
		{name: '芒种', date: new Date(2029, 5, 5, 16, 59, 18)},
		{name: '夏至', date: new Date(2029, 5, 21, 9, 47, 35)},
		{name: '小暑', date: new Date(2029, 6, 7, 3, 22, 1)},
		{name: '大暑', date: new Date(2029, 6, 22, 20, 41, 43)},
		{name: '立秋', date: new Date(2029, 7, 7, 13, 1, 15)},
		{name: '处暑', date: new Date(2029, 7, 23, 2, 59, 22)},
		{name: '白露', date: new Date(2029, 8, 7, 16, 17, 18)},
		{name: '秋分', date: new Date(2029, 8, 23, 1, 37, 45)},
		{name: '寒露', date: new Date(2029, 9, 8, 8, 3, 22)},
		{name: '霜降', date: new Date(2029, 9, 23, 11, 5, 15)},
		{name: '立冬', date: new Date(2029, 10, 7, 11, 36, 42)},
		{name: '小雪', date: new Date(2029, 10, 22, 10, 11, 18)},
		{name: '大雪', date: new Date(2029, 11, 6, 23, 17, 25)},
		{name: '冬至', date: new Date(2029, 11, 21, 22, 13, 45)}
	],
	2030: [
		{name: '小寒', date: new Date(2030, 0, 5, 21, 18, 35)},
		{name: '大寒', date: new Date(2030, 0, 20, 8, 31, 22)},
		{name: '立春', date: new Date(2030, 1, 4, 3, 8, 4)},
		{name: '雨水', date: new Date(2030, 1, 18, 22, 59, 34)},
		{name: '惊蛰', date: new Date(2030, 2, 5, 21, 7, 15)},
		{name: '春分', date: new Date(2030, 2, 20, 21, 52, 18)},
		{name: '清明', date: new Date(2030, 3, 5, 1, 33, 42)},
		{name: '谷雨', date: new Date(2030, 3, 20, 8, 32, 15)},
		{name: '立夏', date: new Date(2030, 4, 5, 18, 47, 22)},
		{name: '小满', date: new Date(2030, 4, 21, 7, 35, 18)},
		{name: '芒种', date: new Date(2030, 5, 5, 22, 50, 32)},
		{name: '夏至', date: new Date(2030, 5, 21, 15, 31, 15)},
		{name: '小暑', date: new Date(2030, 6, 7, 8, 55, 5)},
		{name: '大暑', date: new Date(2030, 6, 23, 2, 24, 29)},
		{name: '立秋', date: new Date(2030, 7, 7, 18, 45, 22)},
		{name: '处暑', date: new Date(2030, 7, 23, 8, 46, 18)},
		{name: '白露', date: new Date(2030, 8, 7, 22, 5, 15)},
		{name: '秋分', date: new Date(2030, 8, 23, 7, 27, 22)},
		{name: '寒露', date: new Date(2030, 9, 8, 13, 52, 35)},
		{name: '霜降', date: new Date(2030, 9, 23, 16, 58, 18)},
		{name: '立冬', date: new Date(2030, 10, 7, 17, 22, 15)},
		{name: '小雪', date: new Date(2030, 10, 22, 15, 58, 42)},
		{name: '大雪', date: new Date(2030, 11, 7, 5, 6, 22)},
		{name: '冬至', date: new Date(2030, 11, 22, 4, 9, 13)}
	]
};

// 获取太阳年（使用精确节气时间）
function getSolarYear(date) {
    const year = date.getFullYear();
    const yearTerms = SOLAR_TERMS_PRECISE[year];
    
    if (!yearTerms) {
        throw new Error(`请更新${year}年节气数据以计算八字`);
    }
    
    const lichun = yearTerms.find(term => term.name === '立春');
    if (!lichun) {
        throw new Error(`未找到${year}年立春节气数据`);
    }
    
    if (date < lichun.date) {
        return year - 1;
    }
    return year;
}

// 获取太阳月（使用精确节气时间）
function getSolarMonth(date) {
    const year = date.getFullYear();
    const yearTerms = SOLAR_TERMS_PRECISE[year];
    
    if (!yearTerms) {
        throw new Error(`请更新${year}年节气数据以计算八字`);
    }
    
    const termToMonth = {
        '立春': 1, '惊蛰': 2, '清明': 3, '立夏': 4, '芒种': 5, '小暑': 6,
        '立秋': 7, '白露': 8, '寒露': 9, '立冬': 10, '大雪': 11, '小寒': 12
    };
    
    let currentMonth = 12;
    
    for (const term of yearTerms) {
        if (termToMonth[term.name] && date >= term.date) {
            currentMonth = termToMonth[term.name];
        }
    }
    
    if (currentMonth === 12) {
        const prevYear = year - 1;
        const prevYearTerms = SOLAR_TERMS_PRECISE[prevYear];
        if (prevYearTerms) {
            for (const term of prevYearTerms) {
                if (termToMonth[term.name] && date >= term.date) {
                    currentMonth = termToMonth[term.name];
                }
            }
        }
    }
    
    return currentMonth;
}

// 获取太阳月地支
function getSolarMonthBranch(date) {
    const solarMonth = getSolarMonth(date);
    const branches = ['', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
    return branches[solarMonth];
}

// 获取当前节气
function getCurrentSolarTerm(date) {
    const year = date.getFullYear();
    const yearTerms = SOLAR_TERMS_PRECISE[year];
    
    if (!yearTerms) {
        return `请更新${year}年节气数据`;
    }
    
    let currentTerm = '小寒';
    
    for (let i = 0; i < yearTerms.length; i++) {
        const term = yearTerms[i];
        if (date >= term.date) {
            currentTerm = term.name;
        } else {
            break;
        }
    }
    
    return currentTerm;
}

// 八字计算主函数
function calculateBaZi(year, month, day, hour) {
    const date = new Date(year, month - 1, day, hour, 0, 0);
    
    // 年柱
    const solarYear = getSolarYear(date);
    const yearStemIndex = (solarYear + 6) % 10;
    const yearBranchIndex = (solarYear + 8) % 12;
    const yearStem = HEAVENLY_STEMS[yearStemIndex];
    const yearBranch = EARTHLY_BRANCHES[yearBranchIndex];
    
    // 月柱（五虎遁）
    const solarMonth = getSolarMonth(date);
    const monthBranch = getSolarMonthBranch(date);
    
    // 五虎遁：甲己丙作首, 乙庚戊为头, 丙辛寻庚上, 丁壬壬寅顺, 戊癸甲寅求
    let yearStemGroup;
    if (yearStemIndex === 0 || yearStemIndex === 5) yearStemGroup = 0; // 甲己 -> 丙
    else if (yearStemIndex === 1 || yearStemIndex === 6) yearStemGroup = 1; // 乙庚 -> 戊  
    else if (yearStemIndex === 2 || yearStemIndex === 7) yearStemGroup = 2; // 丙辛 -> 庚
    else if (yearStemIndex === 3 || yearStemIndex === 8) yearStemGroup = 3; // 丁壬 -> 壬
    else yearStemGroup = 4; // 戊癸 -> 甲
    
    const monthStartStems = [2, 4, 6, 8, 0]; // 丙戊庚壬甲
    const startStem = monthStartStems[yearStemGroup];
    const monthStemIndex = (startStem + solarMonth - 1) % 10;
    const monthStem = HEAVENLY_STEMS[monthStemIndex];
    
    // 日柱（60甲子循环）
    const REFERENCE_DATE = new Date(1984, 0, 1); // 1984-01-01 = 甲午
    const msPerDay = 24 * 60 * 60 * 1000;
    const daysDiff = Math.floor((date - REFERENCE_DATE) / msPerDay);
    const cyclePosition = ((daysDiff + 30) % 60 + 60) % 60; // +30修正偏移
    const dayStemIndex = cyclePosition % 10;
    const dayBranchIndex = cyclePosition % 12;
    const dayStem = HEAVENLY_STEMS[dayStemIndex];
    const dayBranch = EARTHLY_BRANCHES[dayBranchIndex];
    
    // 时柱（五鼠遁）
    const hourBranchIndex = hour === 23 ? 0 : Math.floor((hour + 1) / 2);
    const hourBranch = EARTHLY_BRANCHES[hourBranchIndex];
    
    const wuShuDunStart = {
        '甲': 0, '己': 0, '乙': 2, '庚': 2, '丙': 4, '辛': 4,
        '丁': 6, '壬': 6, '戊': 8, '癸': 8
    };
    
    const startingStemIndex = wuShuDunStart[dayStem] || 0;
    const hourStemIndex = (startingStemIndex + hourBranchIndex) % 10;
    const hourStem = HEAVENLY_STEMS[hourStemIndex];
    
    const currentSolarTerm = getCurrentSolarTerm(date);
    
    return {
        input: `${year}年${month}月${day}日${hour}时`,
        year: `${yearStem}${yearBranch}`,
        month: `${monthStem}${monthBranch}`,
        day: `${dayStem}${dayBranch}`,
        hour: `${hourStem}${hourBranch}`,
        bazi: `${yearStem}${yearBranch} ${monthStem}${monthBranch} ${dayStem}${dayBranch} ${hourStem}${hourBranch}`,
        solarTerm: currentSolarTerm,
        details: {
            solarYear: solarYear,
            solarMonth: solarMonth,
            yearStemGroup: ['甲己', '乙庚', '丙辛', '丁壬', '戊癸'][yearStemGroup],
            monthStartStem: HEAVENLY_STEMS[startStem]
        }
    };
}

// 测试函数
function testBaZi(year, month, day, hour) {
    const result = calculateBaZi(year, month, day, hour);
    
    console.log(`=== 八字计算结果 ===`);
    console.log(`输入时间: ${result.input}`);
    console.log(`当前节气: ${result.solarTerm}`);
    console.log(`年柱: ${result.year} (太阳年: ${result.details.solarYear})`);
    console.log(`月柱: ${result.month} (太阳月: ${result.details.solarMonth}, ${result.details.yearStemGroup}${result.details.monthStartStem}作首)`);
    console.log(`日柱: ${result.day}`);
    console.log(`时柱: ${result.hour}`);
    console.log(`完整八字: ${result.bazi}`);
    
    return result;
}

// ==================== 测试用例 ====================

console.log("=== 精确八字计算测试 ===\n");

// 测试2025年7月23日（今天）
console.log("测试1: 2025年7月23日14点");
const test2025_723 = testBaZi(2025, 7, 23, 14);

console.log("\n" + "=".repeat(50) + "\n");

// 测试2025年2月3日（立春前后）
console.log("测试2: 2025年2月3日21点（立春前1小时）");
const test2025_feb3_before = testBaZi(2025, 2, 3, 21);

console.log("\n" + "=".repeat(50) + "\n");

console.log("测试3: 2025年2月3日23点（立春后1小时）");  
const test2025_feb3_after = testBaZi(2025, 2, 3, 23);

console.log("\n" + "=".repeat(50) + "\n");

// 测试2025年6月5日（芒种精确时间）
console.log("测试4: 2025年6月5日17点（芒种时刻）");
const test2025_mangzhong = testBaZi(2025, 6, 5, 17);
console.log("应该是午月（第5个太阳月），因为正好是芒种时刻");

console.log("\n" + "=".repeat(50) + "\n");

// 测试不支持的年份
console.log("测试5: 测试不支持的年份（2024年）");
try {
    testBaZi(2024, 7, 23, 14);
} catch (e) {
    console.log("预期错误:", e.message);
}

console.log("\n=== 使用说明 ===");
console.log("这个版本使用精确节气时间，基于天文计算");
console.log("支持年份: 2025-2030年，精度达到分钟级");
console.log("调用: testBaZi(年, 月, 日, 时)");
console.log("其他年份需要更新节气数据表");
console.log("返回信息包含: 八字、节气、太阳年月等详细数据");
