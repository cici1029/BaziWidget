// 设置区
const loc = 'Palo+Alto', cs = 2, BZ = 1;

// 八字常量
const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 2025-2030年24节气精确时间表
const SOLAR_TERMS_PRECISE = {
	2025: [{name: '小寒', date: new Date(2025, 0, 5, 16, 22, 30)}, {name: '大寒', date: new Date(2025, 0, 20, 3, 30, 24)}, {name: '立春', date: new Date(2025, 1, 3, 22, 10, 13)}, {name: '雨水', date: new Date(2025, 1, 18, 18, 6, 18)}, {name: '惊蛰', date: new Date(2025, 2, 5, 16, 7, 2)}, {name: '春分', date: new Date(2025, 2, 20, 17, 1, 14)}, {name: '清明', date: new Date(2025, 3, 4, 20, 48, 21)}, {name: '谷雨', date: new Date(2025, 3, 20, 3, 55, 45)}, {name: '立夏', date: new Date(2025, 4, 5, 13, 56, 57)}, {name: '小满', date: new Date(2025, 4, 21, 2, 54, 23)}, {name: '芒种', date: new Date(2025, 5, 5, 17, 56, 16)}, {name: '夏至', date: new Date(2025, 5, 21, 10, 42, 0)}, {name: '小暑', date: new Date(2025, 6, 7, 4, 4, 43)}, {name: '大暑', date: new Date(2025, 6, 22, 21, 29, 11)}, {name: '立秋', date: new Date(2025, 7, 7, 13, 51, 12)}, {name: '处暑', date: new Date(2025, 7, 23, 3, 34, 1)}, {name: '白露', date: new Date(2025, 8, 7, 16, 51, 30)}, {name: '秋分', date: new Date(2025, 8, 23, 2, 19, 36)}, {name: '寒露', date: new Date(2025, 9, 8, 8, 40, 17)}, {name: '霜降', date: new Date(2025, 9, 23, 11, 51, 21)}, {name: '立冬', date: new Date(2025, 10, 7, 12, 35, 23)}, {name: '小雪', date: new Date(2025, 10, 22, 10, 56, 12)}, {name: '大雪', date: new Date(2025, 11, 6, 23, 53, 8)}, {name: '冬至', date: new Date(2025, 11, 21, 23, 2, 48)}],
	2026: [{name: '小寒', date: new Date(2026, 0, 5, 22, 9, 17)}, {name: '大寒', date: new Date(2026, 0, 20, 9, 17, 12)}, {name: '立春', date: new Date(2026, 1, 4, 4, 1, 51)}, {name: '雨水', date: new Date(2026, 1, 18, 23, 51, 39)}, {name: '惊蛰', date: new Date(2026, 2, 5, 21, 58, 43)}, {name: '春分', date: new Date(2026, 2, 20, 22, 45, 42)}, {name: '清明', date: new Date(2026, 3, 5, 2, 39, 43)}, {name: '谷雨', date: new Date(2026, 3, 20, 9, 38, 51)}, {name: '立夏', date: new Date(2026, 4, 5, 19, 48, 27)}, {name: '小满', date: new Date(2026, 4, 21, 8, 36, 28)}, {name: '芒种', date: new Date(2026, 5, 5, 23, 48, 4)}, {name: '夏至', date: new Date(2026, 5, 21, 16, 24, 12)}, {name: '小暑', date: new Date(2026, 6, 7, 9, 56, 40)}, {name: '大暑', date: new Date(2026, 6, 23, 3, 12, 48)}, {name: '立秋', date: new Date(2026, 7, 7, 19, 35, 14)}, {name: '处暑', date: new Date(2026, 7, 23, 9, 25, 32)}, {name: '白露', date: new Date(2026, 8, 7, 22, 40, 15)}, {name: '秋分', date: new Date(2026, 8, 23, 7, 57, 42)}, {name: '寒露', date: new Date(2026, 9, 8, 14, 26, 35)}, {name: '霜降', date: new Date(2026, 9, 23, 17, 34, 21)}, {name: '立冬', date: new Date(2026, 10, 7, 18, 14, 34)}, {name: '小雪', date: new Date(2026, 10, 22, 16, 38, 21)}, {name: '大雪', date: new Date(2026, 11, 7, 5, 42, 15)}, {name: '冬至', date: new Date(2026, 11, 22, 4, 49, 55)}],
	2027: [{name: '小寒', date: new Date(2027, 0, 5, 3, 55, 18)}, {name: '大寒', date: new Date(2027, 0, 20, 15, 3, 15)}, {name: '立春', date: new Date(2027, 1, 4, 9, 46, 0)}, {name: '雨水', date: new Date(2027, 1, 19, 5, 33, 10)}, {name: '惊蛰', date: new Date(2027, 2, 6, 3, 39, 14)}, {name: '春分', date: new Date(2027, 2, 21, 4, 24, 24)}, {name: '清明', date: new Date(2027, 3, 5, 8, 17, 12)}, {name: '谷雨', date: new Date(2027, 3, 20, 15, 17, 20)}, {name: '立夏', date: new Date(2027, 4, 6, 1, 24, 53)}, {name: '小满', date: new Date(2027, 4, 21, 14, 17, 55)}, {name: '芒种', date: new Date(2027, 5, 6, 5, 25, 29)}, {name: '夏至', date: new Date(2027, 5, 21, 22, 10, 30)}, {name: '小暑', date: new Date(2027, 6, 7, 15, 36, 44)}, {name: '大暑', date: new Date(2027, 6, 23, 9, 4, 20)}, {name: '立秋', date: new Date(2027, 7, 8, 1, 20, 32)}, {name: '处暑', date: new Date(2027, 7, 23, 15, 14, 45)}, {name: '白露', date: new Date(2027, 8, 8, 4, 30, 18)}, {name: '秋分', date: new Date(2027, 8, 23, 13, 48, 21)}, {name: '寒露', date: new Date(2027, 9, 8, 20, 15, 42)}, {name: '霜降', date: new Date(2027, 9, 23, 23, 20, 15)}, {name: '立冬', date: new Date(2027, 10, 7, 23, 58, 12)}, {name: '小雪', date: new Date(2027, 10, 22, 22, 23, 36)}, {name: '大雪', date: new Date(2027, 11, 7, 11, 31, 45)}, {name: '冬至', date: new Date(2027, 11, 22, 10, 41, 32)}],
	2028: [{name: '小寒', date: new Date(2028, 0, 5, 9, 41, 45)}, {name: '大寒', date: new Date(2028, 0, 20, 20, 51, 22)}, {name: '立春', date: new Date(2028, 1, 4, 15, 30, 53)}, {name: '雨水', date: new Date(2028, 1, 19, 11, 25, 42)}, {name: '惊蛰', date: new Date(2028, 2, 5, 9, 31, 18)}, {name: '春分', date: new Date(2028, 2, 20, 10, 17, 15)}, {name: '清明', date: new Date(2028, 3, 4, 14, 2, 25)}, {name: '谷雨', date: new Date(2028, 3, 19, 21, 0, 12)}, {name: '立夏', date: new Date(2028, 4, 5, 7, 9, 51)}, {name: '小满', date: new Date(2028, 4, 20, 20, 0, 18)}, {name: '芒种', date: new Date(2028, 5, 5, 11, 10, 45)}, {name: '夏至', date: new Date(2028, 5, 21, 4, 2, 12)}, {name: '小暑', date: new Date(2028, 6, 6, 21, 29, 57)}, {name: '大暑', date: new Date(2028, 6, 22, 14, 53, 38)}, {name: '立秋', date: new Date(2028, 7, 7, 7, 13, 21)}, {name: '处暑', date: new Date(2028, 7, 22, 21, 8, 15)}, {name: '白露', date: new Date(2028, 8, 7, 10, 25, 42)}, {name: '秋分', date: new Date(2028, 8, 22, 19, 44, 35)}, {name: '寒露', date: new Date(2028, 9, 8, 2, 11, 18)}, {name: '霜降', date: new Date(2028, 9, 23, 5, 14, 22)}, {name: '立冬', date: new Date(2028, 10, 7, 5, 48, 15)}, {name: '小雪', date: new Date(2028, 10, 22, 4, 18, 42)}, {name: '大雪', date: new Date(2028, 11, 6, 17, 26, 35)}, {name: '冬至', date: new Date(2028, 11, 21, 16, 19, 25)}],
	2029: [{name: '小寒', date: new Date(2029, 0, 5, 15, 31, 22)}, {name: '大寒', date: new Date(2029, 0, 20, 2, 42, 18)}, {name: '立春', date: new Date(2029, 1, 3, 21, 20, 25)}, {name: '雨水', date: new Date(2029, 1, 18, 17, 7, 34)}, {name: '惊蛰', date: new Date(2029, 2, 5, 15, 17, 42)}, {name: '春分', date: new Date(2029, 2, 20, 16, 1, 25)}, {name: '清明', date: new Date(2029, 3, 4, 19, 46, 18)}, {name: '谷雨', date: new Date(2029, 3, 20, 2, 44, 32)}, {name: '立夏', date: new Date(2029, 4, 5, 12, 57, 15)}, {name: '小满', date: new Date(2029, 4, 21, 1, 46, 22)}, {name: '芒种', date: new Date(2029, 5, 5, 16, 59, 18)}, {name: '夏至', date: new Date(2029, 5, 21, 9, 47, 35)}, {name: '小暑', date: new Date(2029, 6, 7, 3, 22, 1)}, {name: '大暑', date: new Date(2029, 6, 22, 20, 41, 43)}, {name: '立秋', date: new Date(2029, 7, 7, 13, 1, 15)}, {name: '处暑', date: new Date(2029, 7, 23, 2, 59, 22)}, {name: '白露', date: new Date(2029, 8, 7, 16, 17, 18)}, {name: '秋分', date: new Date(2029, 8, 23, 1, 37, 45)}, {name: '寒露', date: new Date(2029, 9, 8, 8, 3, 22)}, {name: '霜降', date: new Date(2029, 9, 23, 11, 5, 15)}, {name: '立冬', date: new Date(2029, 10, 7, 11, 36, 42)}, {name: '小雪', date: new Date(2029, 10, 22, 10, 11, 18)}, {name: '大雪', date: new Date(2029, 11, 6, 23, 17, 25)}, {name: '冬至', date: new Date(2029, 11, 21, 22, 13, 45)}],
	2030: [{name: '小寒', date: new Date(2030, 0, 5, 21, 18, 35)}, {name: '大寒', date: new Date(2030, 0, 20, 8, 31, 22)}, {name: '立春', date: new Date(2030, 1, 4, 3, 8, 4)}, {name: '雨水', date: new Date(2030, 1, 18, 22, 59, 34)}, {name: '惊蛰', date: new Date(2030, 2, 5, 21, 7, 15)}, {name: '春分', date: new Date(2030, 2, 20, 21, 52, 18)}, {name: '清明', date: new Date(2030, 3, 5, 1, 33, 42)}, {name: '谷雨', date: new Date(2030, 3, 20, 8, 32, 15)}, {name: '立夏', date: new Date(2030, 4, 5, 18, 47, 22)}, {name: '小满', date: new Date(2030, 4, 21, 7, 35, 18)}, {name: '芒种', date: new Date(2030, 5, 5, 22, 50, 32)}, {name: '夏至', date: new Date(2030, 5, 21, 15, 31, 15)}, {name: '小暑', date: new Date(2030, 6, 7, 8, 55, 5)}, {name: '大暑', date: new Date(2030, 6, 23, 2, 24, 29)}, {name: '立秋', date: new Date(2030, 7, 7, 18, 45, 22)}, {name: '处暑', date: new Date(2030, 7, 23, 8, 46, 18)}, {name: '白露', date: new Date(2030, 8, 7, 22, 5, 15)}, {name: '秋分', date: new Date(2030, 8, 23, 7, 27, 22)}, {name: '寒露', date: new Date(2030, 9, 8, 13, 52, 35)}, {name: '霜降', date: new Date(2030, 9, 23, 16, 58, 18)}, {name: '立冬', date: new Date(2030, 10, 7, 17, 22, 15)}, {name: '小雪', date: new Date(2030, 10, 22, 15, 58, 42)}, {name: '大雪', date: new Date(2030, 11, 7, 5, 6, 22)}, {name: '冬至', date: new Date(2030, 11, 22, 4, 9, 13)}]
};

// 五行配置
const WUXING_COLORS = {'木': '#4CAF50', '火': '#F44336', '土': '#8D6E63', '金': '#FFC107', '水': '#2196F3'};
const STEM_WUXING = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水'];
const BRANCH_WUXING = ['水', '土', '木', '木', '土', '火', '火', '土', '金', '金', '土', '水'];

// 地支藏干
const HIDDEN_STEMS = {
	'子': ['癸'],
	'丑': ['己', '癸', '辛'],
	'寅': ['甲', '丙', '戊'],
	'卯': ['乙'],
	'辰': ['戊', '乙', '癸'],
	'巳': ['丙', '庚', '戊'],
	'午': ['丁', '己'],
	'未': ['己', '丁', '乙'],
	'申': ['庚', '壬', '戊'],
	'酉': ['辛'],
	'戌': ['戊', '辛', '丁'],
	'亥': ['壬', '甲']
};

// 初始化
const CD = new Date(), wd = CD.getDay(), dm = CD.getHours() * 100 + CD.getMinutes(), ly = CD.getFullYear() % 4 ? 0 : 1, D = getD(), ST = getST(), size = getSize(), CS = [{b: '#1d1d1d', d: '#fff', w: '#fff59d', e: '#b3e5fc', f: ['#b3e5fc', '#ffccbc', '#c8e6c9'], m: '#fff', z: '#ffd54f'}, {b: '#f9f9f9', d: '#1d1d1d', w: '#353535', e: '#4778a9', f: ['#4778a9', '#ff5722', '#4caf50'], m: '#424242', z: '#ff6f00'}];
CS.push(dm > ST[0] - 1 && dm < ST[1] ? CS[1] : CS[0]);

const widget = await createWidget();
Script.setWidget(widget);
Script.complete();

// 核心函数
function getD() {const a = new Date(Date.UTC(CD.getFullYear(), CD.getMonth(), CD.getDate())), b = new Date(Date.UTC(CD.getFullYear(), 0, 0)); return (a - b) / 86400000;}
function getST() {const a = 20 / 31, b = 2 / 3, c = 60 / 89; if (D > 355 + ly) return [500 + (D - 356) * c | 0, 1859 - (D - 356) * c | 0]; else if (D > 265 + ly) return [559 - (D - 266) * b | 0, 1800 + (D - 266) * b | 0]; else if (D > 172 + ly) return [659 - (D - 173) * a | 0, 1700 + (D - 173) * a | 0]; else if (D > 79 + ly) return [600 + (D - 80) * a | 0, 1759 - (D - 80) * a | 0]; else return [559 - (79 - D) * c | 0, 1800 + (79 - D) * c | 0];}
function getSize() {return ({small: 0, medium: 1, large: 2, extraLarge: 3, accessoryRectangular: 4, accessoryInline: 5, accessoryCircular: 6})[config.widgetFamily] ?? 5;}

async function createWidget() {
	const w = new ListWidget();
	w.backgroundColor = new Color(CS[cs].b, 0.95);
	
	if (BZ && size > 0 && size < 4) {
		const mainStack = w.addStack(), dates = getDates(), solarTerm = getCurrentSolarTerm(CD);
		mainStack.layoutHorizontally();
		mainStack.spacing = 12;
		
		// 左侧信息
		const leftStack = mainStack.addStack();
		leftStack.layoutVertically();
		leftStack.spacing = 6;
		
		const dateStack = leftStack.addStack();
		dateStack.layoutHorizontally();
		dateStack.spacing = 8;
		
		const lunarText = dateStack.addText(dates[2]);
		lunarText.font = Font.boldSystemFont(16);
		lunarText.textColor = new Color(CS[cs].d);
		
		const solarTermText = dateStack.addText(solarTerm);
		solarTermText.font = Font.systemFont(14);
		solarTermText.textColor = new Color(CS[cs].z, 0.85);
		
		// 节气倒计时
		const nextTerm = getNextSolarTerm(CD);
		if (nextTerm) {
			leftStack.addSpacer(4);
			const termCountdown = leftStack.addText(`距离${nextTerm.name}还有${nextTerm.days}天`);
			termCountdown.font = Font.systemFont(13);
			termCountdown.textColor = new Color(CS[cs].e, 0.9);
		}
		
		leftStack.addSpacer(4);
		let wtext = '';
		try {wtext = await getWeather(loc);} catch (e) {wtext = '晴朗 · 数据更新中';}
		const weatherStack = leftStack.addStack();
		weatherStack.layoutHorizontally();
		weatherStack.spacing = 6;
		
		const weatherParts = wtext.split(' · ');
		if (weatherParts.length > 0) {
			const conditionText = weatherStack.addText(weatherParts[0]);
			conditionText.font = Font.systemFont(12);
			conditionText.textColor = new Color(CS[cs].w, 0.9);
			
			if (weatherParts[1]) {
				const tempText = weatherStack.addText('· ' + weatherParts[1]);
				tempText.font = Font.systemFont(12);
				tempText.textColor = new Color(CS[cs].w, 0.7);
			}
		}
		
		mainStack.addSpacer();
		
		// 右侧八字
		if (dates[4]) {
			const baziStack = mainStack.addStack();
			baziStack.layoutHorizontally();
			baziStack.spacing = 8;
			
			['year', 'month', 'day', 'hour'].forEach((pillar, i) => {
				const pillarStack = baziStack.addStack();
				pillarStack.layoutVertically();
				pillarStack.spacing = 2;
				pillarStack.size = new Size(36, -1);
				pillarStack.centerAlignContent();
				
				const p = dates[4].pillars[pillar];
				
				// 标签在上（居中）
				const labelStack = pillarStack.addStack();
				labelStack.size = new Size(36, -1);
				labelStack.addSpacer();
				const labelText = labelStack.addText(['年', '月', '日', '时'][i]);
				labelText.font = Font.systemFont(10);
				labelText.textColor = new Color(CS[cs].m, 0.6);
				labelStack.addSpacer();
				
				// 天干
				const stemStack = pillarStack.addStack();
				stemStack.size = new Size(36, -1);
				stemStack.addSpacer();
				const stemText = stemStack.addText(p.stem);
				stemText.font = Font.boldSystemFont(20);
				stemText.textColor = new Color(p.stemColor);
				stemStack.addSpacer();
				
				// 地支
				const branchStack = pillarStack.addStack();
				branchStack.size = new Size(36, -1);
				branchStack.addSpacer();
				const branchText = branchStack.addText(p.branch);
				branchText.font = Font.boldSystemFont(20);
				branchText.textColor = new Color(p.branchColor);
				branchStack.addSpacer();
				
				// 藏干（竖排）
				const hiddenStems = HIDDEN_STEMS[p.branch] || [];
				hiddenStems.forEach((stem, idx) => {
					const hiddenStack = pillarStack.addStack();
					hiddenStack.size = new Size(36, -1);
					hiddenStack.addSpacer();
					const hiddenText = hiddenStack.addText(stem);
					hiddenText.font = Font.systemFont(10);
					const stemIndex = HEAVENLY_STEMS.indexOf(stem);
					hiddenText.textColor = new Color(WUXING_COLORS[STEM_WUXING[stemIndex]], 0.7);
					hiddenStack.addSpacer();
				});
			});
		}
	} else {
		// 其他尺寸回退布局
		const dates = getDates(), solarTerm = getCurrentSolarTerm(CD);
		let datext = BZ && dates[4] ? (!size ? `${dates[2]} · ${solarTerm}` : size < 5 ? `${dates[2]} · ${solarTerm}` : size == 6 ? `${dates[2]} ${solarTerm}` : dates[2]) : (!size ? `${dates[0]} · ${dates[1]}` : size < 4 ? `${dates[0]} · ${dates[1]} · ${dates[2]} · 全年${dates[3]}%` : size < 5 ? `${dates[2]} 全年${dates[3]}%` : size < 6 ? `${dates[2]} ${dates[3]}%` : dates[2]);
		
		const date = w.addText(datext);
		if (size < 5) {
			date.font = Font.boldSystemFont(14);
			if (size < 4) date.textColor = new Color(CS[cs].d);
		} else if (size == 6) {
			date.centerAlignText();
			date.font = Font.systemFont(10);
			w.addSpacer(4);
			const date2 = w.addText(dates[3] + '%');
			date2.centerAlignText();
			date2.font = Font.systemFont(9);
			w.addAccessoryWidgetBackground = true;
		}
		
		if (!BZ && size < 5) {
			w.addSpacer(6);
			let wtext = '';
			try {wtext = await getWeather(loc);} catch (e) {wtext = '暂时与气象卫星失去了联系';}
			const weather = w.addText(wtext);
			weather.font = Font.systemFont(12);
			if (size < 4) weather.textColor = new Color(CS[cs].w, 0.81);
		}
	}
	return w;
}

function getDates() {
	const DF = new DateFormatter();
	DF.dateFormat = 'M月d日';
	const bazi = BZ ? getBaZi() : null;
	return [DF.string(CD), `周${['日', '一', '二', '三', '四', '五', '六'][wd]}`, lunar(D), D / (365 + ly) * 100 | 0, bazi];
}

function lunar(D) {
	const y = CD.getFullYear(), L = {'2025': [-1, 28, 58, 87, 117, 146, 175, 205, 234, 264, 293, 323, 353], '2026': [-12, 18, 47, 77, 106, 136, 165, 194, 224, 253, 282, 312, 342], '2027': [-23, 7, 36, 66, 96, 125, 155, 184, 213, 243, 272, 301, 331, 361], '2028': [-4, 25, 55, 85, 115, 144, 174, 203, 232, 262, 291, 320, 350], '2029': [-16, 14, 43, 73, 103, 132, 162, 191, 221, 250, 280, 309, 338], '2030': [-27, 3, 33, 62, 92, 121, 151, 181, 210, 240, 269, 299, 328, 358]}, Lx = {'2025': ['腊', '正', '二', '三', '四', '五', '六', '闰六', '七', '八', '九', '十', '冬'], '2026': ['冬', '腊', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬'], '2027': ['冬', '腊', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'], '2028': ['腊', '正', '二', '三', '四', '五', '闰五', '六', '七', '八', '九', '十', '冬'], '2029': ['冬', '腊', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬'], '2030': ['冬', '腊', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']};
	let i = L[y].length - 1;
	while (D < L[y][i] + 1) i--;
	return Lx[y][i] + '月' + zh(D - L[y][i]);
}

function zh(x) {
	const Z = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
	return x < 11 ? '初' + Z[x] : x < 20 ? '十' + Z[x - 10] : x == 20 ? '二十' : x < 30 ? '廿' + Z[x - 20] : '三十';
}

function getBaZi() {
	const hour = CD.getHours(), solarYear = getSolarYear(CD), solarMonth = getSolarMonth(CD);
	
	// 年柱
	const yearStemIndex = (solarYear + 6) % 10, yearBranchIndex = (solarYear + 8) % 12;
	const yearStem = HEAVENLY_STEMS[yearStemIndex], yearBranch = EARTHLY_BRANCHES[yearBranchIndex];
	
	// 月柱 - 五虎遁
	const monthStartStems = [2, 4, 6, 8, 0], yearStemGroup = yearStemIndex === 0 || yearStemIndex === 5 ? 0 : yearStemIndex === 1 || yearStemIndex === 6 ? 1 : yearStemIndex === 2 || yearStemIndex === 7 ? 2 : yearStemIndex === 3 || yearStemIndex === 8 ? 3 : 4;
	const monthStemIndex = (monthStartStems[yearStemGroup] + solarMonth - 1) % 10, monthBranch = getSolarMonthBranch(CD), monthStem = HEAVENLY_STEMS[monthStemIndex];
	
	// 日柱
	const daysDiff = Math.floor((CD - new Date(1984, 0, 1)) / 86400000), cyclePosition = ((daysDiff + 30) % 60 + 60) % 60;
	const dayStemIndex = cyclePosition % 10, dayBranchIndex = cyclePosition % 12;
	const dayStem = HEAVENLY_STEMS[dayStemIndex], dayBranch = EARTHLY_BRANCHES[dayBranchIndex];
	
	// 时柱 - 五鼠遁
	const hourBranchIndex = hour === 23 ? 0 : Math.floor((hour + 1) / 2), wuShuDunStart = {'甲': 0, '己': 0, '乙': 2, '庚': 2, '丙': 4, '辛': 4, '丁': 6, '壬': 6, '戊': 8, '癸': 8};
	const hourStemIndex = (wuShuDunStart[dayStem] + hourBranchIndex) % 10, hourStem = HEAVENLY_STEMS[hourStemIndex], hourBranch = EARTHLY_BRANCHES[hourBranchIndex];
	
	return {
		full: `${yearStem}${yearBranch} ${monthStem}${monthBranch} ${dayStem}${dayBranch} ${hourStem}${hourBranch}`,
		pillars: {
			year: {stem: yearStem, branch: yearBranch, stemColor: WUXING_COLORS[STEM_WUXING[yearStemIndex]], branchColor: WUXING_COLORS[BRANCH_WUXING[yearBranchIndex]]},
			month: {stem: monthStem, branch: monthBranch, stemColor: WUXING_COLORS[STEM_WUXING[monthStemIndex]], branchColor: WUXING_COLORS[BRANCH_WUXING[EARTHLY_BRANCHES.indexOf(monthBranch)]]},
			day: {stem: dayStem, branch: dayBranch, stemColor: WUXING_COLORS[STEM_WUXING[dayStemIndex]], branchColor: WUXING_COLORS[BRANCH_WUXING[dayBranchIndex]]},
			hour: {stem: hourStem, branch: hourBranch, stemColor: WUXING_COLORS[STEM_WUXING[hourStemIndex]], branchColor: WUXING_COLORS[BRANCH_WUXING[hourBranchIndex]]}
		}
	};
}

function getCurrentSolarTerm(date) {
	const yearTerms = SOLAR_TERMS_PRECISE[date.getFullYear()];
	if (!yearTerms) return `请更新${date.getFullYear()}年节气数据`;
	let currentTerm = '冬至';
	for (const term of yearTerms) if (date >= term.date) currentTerm = term.name; else break;
	return currentTerm;
}

function getSolarYear(date) {
	const yearTerms = SOLAR_TERMS_PRECISE[date.getFullYear()];
	if (!yearTerms) throw new Error(`请更新${date.getFullYear()}年节气数据以计算八字`);
	const lichun = yearTerms.find(term => term.name === '立春');
	if (!lichun) throw new Error(`未找到${date.getFullYear()}年立春节气数据`);
	return date < lichun.date ? date.getFullYear() - 1 : date.getFullYear();
}

function getSolarMonth(date) {
	const yearTerms = SOLAR_TERMS_PRECISE[date.getFullYear()];
	if (!yearTerms) throw new Error(`请更新${date.getFullYear()}年节气数据以计算八字`);
	const termToMonth = {'立春': 1, '惊蛰': 2, '清明': 3, '立夏': 4, '芒种': 5, '小暑': 6, '立秋': 7, '白露': 8, '寒露': 9, '立冬': 10, '大雪': 11, '小寒': 12};
	let currentMonth = null;
	for (const term of yearTerms) if (termToMonth[term.name] && date >= term.date) currentMonth = termToMonth[term.name];
	if (currentMonth === null) {
		const prevYearTerms = SOLAR_TERMS_PRECISE[date.getFullYear() - 1];
		if (prevYearTerms) for (const term of prevYearTerms) if (termToMonth[term.name] && date >= term.date) currentMonth = termToMonth[term.name];
	}
	return currentMonth || 12;
}

function getSolarMonthBranch(date) {
	const monthBranches = ['', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥', '子', '丑'];
	return monthBranches[getSolarMonth(date)] || '寅';
}

function getNextSolarTerm(date) {
	const yearTerms = SOLAR_TERMS_PRECISE[date.getFullYear()];
	const nextYearTerms = SOLAR_TERMS_PRECISE[date.getFullYear() + 1];
	
	if (!yearTerms) return null;
	
	for (const term of yearTerms) {
		if (date < term.date) {
			const daysDiff = Math.ceil((term.date - date) / 86400000);
			return {name: term.name, days: daysDiff};
		}
	}
	
	if (nextYearTerms && nextYearTerms.length > 0) {
		const daysDiff = Math.ceil((nextYearTerms[0].date - date) / 86400000);
		return {name: nextYearTerms[0].name, days: daysDiff};
	}
	
	return null;
}

async function getWeather(loc) {
	const req = new Request('http://wttr.in/' + loc + '?format=j1&lang=zh');
	req.allowInsecureRequest = true;
	const res = await req.loadJSON(), CC = res.current_condition[0], W = res.weather[0], cv = CC['lang_zh'][0].value, n = Math.ceil((CD.getHours() + 1) / 3), fv = n < 8 ? W.hourly[n]['lang_zh'][0].value : res.weather[1].hourly[0]['lang_zh'][0].value, t = +CC.temp_C, l = +W.mintempC, h = +W.maxtempC, ll = t < l ? t : l, hh = t > h ? t : h;
	const rainsnow = x => x.includes('雪') ? '❄️' : x.includes('雨') ? '🌧️' : '';
	const icon = rainsnow(fv);
	return size && size < 4 ? `${cv}${icon ? ' ' + icon : ''} · ${t}° (${ll}°-${hh}°)` : `${cv}${icon ? ' ' + icon : ''} ${t}° (${ll}/${hh})`;
}
