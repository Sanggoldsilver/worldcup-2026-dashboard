// 2026 FIFA World Cup 데이터 및 기능 로직
document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. 2026 월드컵 상세 데이터베이스
    // ==========================================
    const teams = {
        // Group A
        "멕시코": { group: "A", flag: "🇲🇽", rank: 15, att: 83, mid: 80, def: 79, spd: 84, phy: 81, star: "산티아고 히메네스", stat: "홈 관중 버프", p: 1, w: 0, d: 1, l: 0, gf: 1, ga: 1, pts: 1 },
        "남아공": { group: "A", flag: "🇿🇦", rank: 59, att: 72, mid: 71, def: 70, spd: 76, phy: 73, star: "퍼시 타우", stat: "끈질긴 수비력", p: 1, w: 0, d: 1, l: 0, gf: 1, ga: 1, pts: 1 },
        "대한민국": { group: "A", flag: "🇰🇷", rank: 22, att: 84, mid: 81, def: 78, spd: 86, phy: 79, star: "손흥민", stat: "최근 5경기 12골", p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3 },
        "체코": { group: "A", flag: "🇨🇿", rank: 36, att: 78, mid: 76, def: 77, spd: 75, phy: 82, star: "파트리크 시크", stat: "높은 제공권", p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0 },
        
        // Group B
        "캐나다": { group: "B", flag: "🇨🇦", rank: 38, att: 79, mid: 75, def: 74, spd: 89, phy: 78, star: "알폰소 데이비스", stat: "빠른 역습 전개", p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0 },
        "이탈리아": { group: "B", flag: "🇮🇹", rank: 9, att: 86, mid: 88, def: 89, spd: 80, phy: 84, star: "페데리코 키에사", stat: "명가 부활 선언", p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3 },
        "카타르": { group: "B", flag: "🇶🇦", rank: 46, att: 74, mid: 75, def: 71, spd: 78, phy: 70, star: "아크람 아피프", stat: "아시안컵 챔피언", p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 3, pts: 0 },
        "스위스": { group: "B", flag: "🇨🇭", rank: 19, att: 80, mid: 83, def: 82, spd: 79, phy: 81, star: "그라니트 자카", stat: "조직력의 끝판왕", p: 1, w: 1, d: 0, l: 0, gf: 3, ga: 1, pts: 3 },

        // Group C
        "브라질": { group: "C", flag: "🇧🇷", rank: 5, att: 93, mid: 90, def: 88, spd: 91, phy: 83, star: "비니시우스 Jr.", stat: "통산 5회 우승국", p: 1, w: 1, d: 0, l: 0, gf: 3, ga: 0, pts: 3 },
        "모로코": { group: "C", flag: "🇲🇦", rank: 13, att: 83, mid: 85, def: 84, spd: 85, phy: 82, star: "아슈라프 하키미", stat: "철벽 수비 라인", p: 1, w: 0, d: 0, l: 1, gf: 0, ga: 3, pts: 0 },
        "아이티": { group: "C", flag: "🇭🇹", rank: 86, att: 68, mid: 66, def: 64, spd: 78, phy: 72, star: "프란츠디 피에로", stat: "북중미 언더독", p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0 },
        "스코틀랜드": { group: "C", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", rank: 39, att: 77, mid: 80, def: 76, spd: 77, phy: 83, star: "스콧 맥토미니", stat: "강력한 중원 압박", p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3 },

        // Group D
        "미국": { group: "D", flag: "🇺🇸", rank: 16, att: 83, mid: 81, def: 80, spd: 87, phy: 82, star: "크리스천 풀리식", stat: "개최국 어드밴티지", p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 0, pts: 3 },
        "파라과이": { group: "D", flag: "🇵🇾", rank: 56, att: 74, mid: 75, def: 76, spd: 78, phy: 80, star: "미겔 알미론", stat: "남미 특유의 투지", p: 1, w: 0, d: 0, l: 1, gf: 0, ga: 2, pts: 0 },
        "호주": { group: "D", flag: "🇦🇺", rank: 24, att: 76, mid: 75, def: 75, spd: 76, phy: 85, star: "해리 수타", stat: "탄탄한 체격 조건", p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0 },
        "터키": { group: "D", flag: "🇹🇷", rank: 26, att: 81, mid: 82, def: 78, spd: 81, phy: 80, star: "하칸 찰하놀루", stat: "날카로운 세트피스", p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3 },

        // Group E
        "독일": { group: "E", flag: "🇩🇪", rank: 12, att: 88, mid: 89, def: 85, spd: 84, phy: 86, star: "자말 무시알라", stat: "전차군단 부활 선언", p: 1, w: 1, d: 0, l: 0, gf: 4, ga: 0, pts: 3 },
        "퀴라소": { group: "E", flag: "🇨🇼", rank: 90, att: 65, mid: 66, def: 63, spd: 74, phy: 70, star: "레안드로 바쿠나", stat: "첫 월드컵 도전", p: 1, w: 0, d: 0, l: 1, gf: 0, ga: 4, pts: 0 },
        "코트디부아르": { group: "E", flag: "🇨🇮", rank: 35, att: 81, mid: 80, def: 78, spd: 83, phy: 85, star: "세바스티앵 알레", stat: "아프리카의 맹수", p: 1, w: 1, d: 0, l: 0, gf: 2, ga: 1, pts: 3 },
        "에콰도르": { group: "E", flag: "🇪🇨", rank: 30, att: 79, mid: 81, def: 83, spd: 82, phy: 84, star: "모이세스 카이세도", stat: "질식 수비 지향", p: 1, w: 0, d: 0, l: 1, gf: 1, ga: 2, pts: 0 },

        // Group F
        "네덜란드": { group: "F", flag: "🇳🇱", rank: 7, att: 86, mid: 87, def: 90, spd: 83, phy: 86, star: "버질 반 다이크", stat: "오렌지 군단 벽수비", p: 1, w: 0, d: 1, l: 0, gf: 2, ga: 2, pts: 1 },
        "일본": { group: "F", flag: "🇯🇵", rank: 18, att: 82, mid: 84, def: 80, spd: 83, phy: 76, star: "쿠보 타케후사", stat: "유기적인 패스 워크", p: 1, w: 0, d: 1, l: 0, gf: 2, ga: 2, pts: 1 },
        "우크라이나": { group: "F", flag: "🇺🇦", rank: 25, att: 80, mid: 81, def: 79, spd: 82, phy: 79, star: "미하일로 무드리크", stat: "빠른 속도의 윙어", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "튀니지": { group: "F", flag: "🇹🇳", rank: 41, att: 73, mid: 74, def: 75, spd: 75, phy: 78, star: "엘리스 스키리", stat: "조직력 수비 스타일", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },

        // Group G
        "벨기에": { group: "G", flag: "🇧🇪", rank: 8, att: 87, mid: 88, def: 83, spd: 85, phy: 81, star: "케빈 더 브라위너", stat: "공간 창출 마스터", p: 1, w: 1, d: 0, l: 0, gf: 3, ga: 0, pts: 3 },
        "이집트": { group: "G", flag: "🇪🇬", rank: 32, att: 82, mid: 77, def: 75, spd: 84, phy: 78, star: "모하메드 살라", stat: "파라오의 폭발력", p: 1, w: 0, d: 0, l: 1, gf: 0, ga: 3, pts: 0 },
        "이란": { group: "G", flag: "🇮🇷", rank: 20, att: 79, mid: 76, def: 78, spd: 77, phy: 80, star: "메흐디 타레미", stat: "역습 특화 전술", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "뉴질랜드": { group: "G", flag: "🇳🇿", rank: 85, att: 69, mid: 68, def: 67, spd: 71, phy: 80, star: "크리스 우드", stat: "높은 롱볼 축구", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },

        // Group H
        "스페인": { group: "H", flag: "🇪🇸", rank: 3, att: 90, mid: 94, def: 87, spd: 87, phy: 78, star: "라민 야말", stat: "티키타카 마에스트로", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "카보베르데": { group: "H", flag: "🇨🇻", rank: 65, att: 71, mid: 70, def: 68, spd: 79, phy: 74, star: "라이언 멘데스", stat: "아프리카의 돌풍", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "사우디": { group: "H", flag: "🇸🇦", rank: 53, att: 73, mid: 74, def: 71, spd: 77, phy: 73, star: "살렘 알 도사리", stat: "중동 축구의 맹주", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "우루과이": { group: "H", flag: "🇺🇾", rank: 11, att: 87, mid: 88, def: 85, spd: 86, phy: 90, star: "페데리코 발베르데", stat: "지치지 않는 체력", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },

        // Group I
        "프랑스": { group: "I", flag: "🇫🇷", rank: 2, att: 94, mid: 90, def: 91, spd: 94, phy: 89, star: "킬리안 음바페", stat: "우승 후보 1순위", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "세네갈": { group: "I", flag: "🇸🇳", rank: 17, att: 81, mid: 80, def: 81, spd: 86, phy: 87, star: "사디오 마네", stat: "피지컬 강국의 위용", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "볼리비아": { group: "I", flag: "🇧🇴", rank: 82, att: 68, mid: 67, def: 66, spd: 73, phy: 76, star: "라미로 바카", stat: "고산지대 킬러", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "노르웨이": { group: "I", flag: "🇳🇴", rank: 45, att: 87, mid: 84, def: 78, spd: 82, phy: 85, star: "엘링 홀란드", stat: "파괴적인 스트라이커", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },

        // Group J
        "아르헨티나": { group: "J", flag: "🇦🇷", rank: 1, att: 95, mid: 92, def: 87, spd: 84, phy: 81, star: "리오넬 메시", stat: "디펜딩 챔피언 위엄", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "알제리": { group: "J", flag: "🇩🇿", rank: 31, att: 80, mid: 79, def: 77, spd: 81, phy: 80, star: "리야드 마레즈", stat: "사막의 여우들", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "오스트리아": { group: "J", flag: "🇦🇹", rank: 23, att: 81, mid: 82, def: 80, spd: 80, phy: 83, star: "다비드 알라바", stat: "견고한 수비 밸런스", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "요르단": { group: "J", flag: "🇯🇴", rank: 68, att: 72, mid: 70, def: 68, spd: 76, phy: 72, star: "무사 알 타마리", stat: "돌풍의 주역 도전", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },

        // Group K
        "포르투갈": { group: "K", flag: "🇵🇹", rank: 6, att: 91, mid: 89, def: 86, spd: 86, phy: 81, star: "브루노 페르난데스", stat: "호화 스쿼드의 힘", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "자메이카": { group: "K", flag: "🇯🇲", rank: 55, att: 75, mid: 72, def: 70, spd: 84, phy: 80, star: "레온 베일리", stat: "스피드 위주의 전개", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "우즈벡": { group: "K", flag: "🇺🇿", rank: 62, att: 73, mid: 74, def: 72, spd: 76, phy: 77, star: "엘도르 쇼무로도프", stat: "중앙아시아의 맹주", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "콜롬비아": { group: "K", flag: "🇨🇴", rank: 14, att: 84, mid: 83, def: 82, spd: 84, phy: 83, star: "루이스 디아스", stat: "정열의 남미 공격 축구", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },

        // Group L
        "잉글랜드": { group: "L", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", rank: 4, att: 92, mid: 93, def: 88, spd: 87, phy: 85, star: "주드 벨링엄", stat: "황금 세대의 완성형", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "크로아티아": { group: "L", flag: "🇭🇷", rank: 10, att: 82, mid: 89, def: 84, spd: 77, phy: 81, star: "루카 모드리치", stat: "노련한 경기 조율", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "가나": { group: "L", flag: "🇬🇭", rank: 60, att: 76, mid: 75, def: 73, spd: 83, phy: 82, star: "모하메드 쿠두스", stat: "블랙 스타즈의 파워", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 },
        "파나마": { group: "L", flag: "🇵🇦", rank: 43, att: 72, mid: 71, def: 73, spd: 77, phy: 76, star: "아달베르토 카라스키야", stat: "복병으로서의 이변", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }
    };

    // ==========================================
    // 2. 전체 매치 일정 & 결과 데이터베이스
    // ==========================================
    const matches = [
        // 6월 11일 경기
        { date: "2026-06-11", group: "A", team1: "멕시코", team2: "남아공", score1: 1, score2: 1, status: "FT", time: "09:00", stadium: "아즈테카 스타디움 (멕시코시티)" },
        { date: "2026-06-11", group: "A", team1: "대한민국", team2: "체코", score1: 2, score2: 1, status: "FT", time: "12:00", stadium: "소파이 스타디움 (로스앤젤레스)" },
        
        // 6월 12일 경기
        { date: "2026-06-12", group: "B", team1: "캐나다", team2: "이탈리아", score1: 1, score2: 2, status: "FT", time: "08:00", stadium: "BC 플레이스 (밴쿠버)" },
        { date: "2026-06-12", group: "D", team1: "미국", team2: "파라과이", score1: 2, score2: 0, status: "FT", time: "11:00", stadium: "메트라이프 스타디움 (뉴욕)" },
        
        // 6월 13일 경기
        { date: "2026-06-13", group: "B", team1: "카타르", team2: "스위스", score1: 1, score2: 3, status: "FT", time: "09:00", stadium: "리바이스 스타디움 (샌타클래라)" },
        { date: "2026-06-13", group: "C", team1: "브라질", team2: "모로코", score1: 3, score2: 0, status: "FT", time: "13:00", stadium: "메르세데스-벤츠 스타디움 (애틀랜타)" },
        
        // 6월 14일 경기
        { date: "2026-06-14", group: "C", team1: "아이티", team2: "스코틀랜드", score1: 1, score2: 2, status: "FT", time: "07:00", stadium: "하드록 스타디움 (마이애미)" },
        { date: "2026-06-14", group: "D", team1: "호주", team2: "터키", score1: 1, score2: 2, status: "FT", time: "10:00", stadium: "Gillette 스타디움 (보스턴)" },
        
        // 6월 15일 경기 (오늘자 매치 완료)
        { date: "2026-06-15", group: "E", team1: "에콰도르", team2: "코트디부아르", score1: 1, score2: 2, status: "FT", time: "06:00", stadium: "NRG 스타디움 (휴스턴)" },
        { date: "2026-06-15", group: "F", team1: "일본", team2: "네덜란드", score1: 2, score2: 2, status: "FT", time: "09:00", stadium: "루멘 필드 (시애틀)" },
        { date: "2026-06-15", group: "E", team1: "독일", team2: "퀴라소", score1: 4, score2: 0, status: "FT", time: "12:00", stadium: "링컨 파이낸셜 필드 (필라델피아)" },
        { date: "2026-06-15", group: "G", team1: "벨기에", team2: "이집트", score1: 3, score2: 0, status: "FT", time: "15:00", stadium: "AT&T 스타디움 (댈러스)" },

        // 향후 주요 경기 일정 (예정)
        { date: "2026-06-16", group: "A", team1: "대한민국", team2: "남아공", score1: null, score2: null, status: "UPCOMING", time: "08:00", stadium: "BC 플레이스 (밴쿠버)" },
        { date: "2026-06-16", group: "A", team1: "멕시코", team2: "체코", score1: null, score2: null, status: "UPCOMING", time: "11:00", stadium: "아즈테카 스타디움 (멕시코시티)" },
        { date: "2026-06-17", group: "H", team1: "스페인", team2: "우루과이", score1: null, score2: null, status: "UPCOMING", time: "09:00", stadium: "메트라이프 스타디움 (뉴욕)" },
        { date: "2026-06-17", group: "I", team1: "프랑스", team2: "노르웨이", score1: null, score2: null, status: "UPCOMING", time: "12:00", stadium: "소파이 스타디움 (로스앤젤레스)" },
        { date: "2026-06-18", group: "J", team1: "아르헨티나", team2: "오스트리아", score1: null, score2: null, status: "UPCOMING", time: "10:00", stadium: "AT&T 스타디움 (댈러스)" }
    ];

    // ==========================================
    // 3. 탭 전환 기능 로직
    // ==========================================
    const tabBtns = document.querySelectorAll(".nav-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetTab = btn.getAttribute("data-tab");

            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            const targetEl = document.getElementById(targetTab);
            targetEl.classList.add("active");
        });
    });

    // ==========================================
    // 4. 대시보드 렌더링
    // ==========================================
    function renderDashboard() {
        const recentMatchesList = document.getElementById("recent-matches-list");
        const featuredTeamsList = document.getElementById("featured-teams-list");

        // 4-1. 최근 및 실시간 경기 리스트 (오늘/어제 완료된 경기 5개 표시)
        const recentPlayed = matches.filter(m => m.status === "FT").slice(-5).reverse();
        recentMatchesList.innerHTML = recentPlayed.map(m => {
            const t1 = teams[m.team1];
            const t2 = teams[m.team2];
            const t1Winner = m.score1 > m.score2 ? "winner" : "";
            const t2Winner = m.score2 > m.score1 ? "winner" : "";

            return `
                <div class="match-card">
                    <div class="match-time-status">
                        <span class="match-status-tag ft">종료</span>
                        <span class="match-time-val">${m.date} ${m.time}</span>
                    </div>
                    <div class="match-teams-display">
                        <div class="team-row ${t1Winner}">
                            <span class="team-flag-mini">${t1.flag}</span>
                            <span class="team-name">${m.team1}</span>
                        </div>
                        <div class="team-row ${t2Winner}">
                            <span class="team-flag-mini">${t2.flag}</span>
                            <span class="team-name">${m.team2}</span>
                        </div>
                    </div>
                    <div class="match-scores-display">
                        <span class="score-val">${m.score1}</span>
                        <span class="score-val">${m.score2}</span>
                    </div>
                    <div class="match-meta-display">
                        <span><i class="fa-solid fa-location-dot"></i> ${m.stadium.split(" (")[0]}</span>
                        <span><i class="fa-solid fa-trophy"></i> 조별리그 ${t1.group}조</span>
                    </div>
                </div>
            `;
        }).join("");

        // 4-2. 관심 팀 리스트 (한국, 브라질, 독일, 이탈리아, 일본 등)
        const interestTeams = ["대한민국", "브라질", "독일", "이탈리아", "일본", "멕시코"];
        featuredTeamsList.innerHTML = interestTeams.map(name => {
            const t = teams[name];
            return `
                <div class="featured-team-row">
                    <div class="featured-team-info">
                        <span class="team-flag-mini">${t.flag}</span>
                        <span class="team-name" style="font-weight:600;">${name}</span>
                        <span class="rank-badge">FIFA 랭킹 ${t.rank}위</span>
                    </div>
                    <div class="featured-team-stats">
                        <div class="f-stat">
                            <span class="f-stat-val">${t.w}승 ${t.d}무 ${t.l}패</span>
                            <span class="f-stat-lbl">경기 전적</span>
                        </div>
                        <div class="f-stat">
                            <span class="f-stat-val" style="color:var(--accent-teal)">${t.pts}</span>
                            <span class="f-stat-lbl">승점</span>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    // ==========================================
    // 5. 일정 페이지 렌더링 & 필터링
    // ==========================================
    const dateFilter = document.getElementById("schedule-date-filter");
    const groupFilter = document.getElementById("schedule-group-filter");

    function renderSchedule() {
        const tbody = document.getElementById("schedule-tbody");
        const selDate = dateFilter.value;
        const selGroup = groupFilter.value;

        // 필터 조건 만족 체크
        const filtered = matches.filter(m => {
            const dateMatch = selDate === "all" || 
                (selDate === "future" && m.status === "UPCOMING") || 
                m.date === selDate;
            const groupMatch = selGroup === "all" || m.group === selGroup;
            return dateMatch && groupMatch;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="color:var(--text-muted); padding: 3rem;">일치하는 경기 일정이 없습니다.</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(m => {
            const t1 = teams[m.team1];
            const t2 = teams[m.team2];
            
            let scoreDisplay = "";
            let statusTag = "";

            if (m.status === "FT") {
                scoreDisplay = `<div class="schedule-score-badge">${m.score1} : ${m.score2}</div>`;
                statusTag = `<span class="match-status-tag ft">경기 종료</span>`;
            } else {
                scoreDisplay = `<div class="schedule-score-badge future-vs">VS</div>`;
                statusTag = `<span class="match-status-tag upcoming">대기 중</span>`;
            }

            return `
                <tr>
                    <td>
                        <div class="match-time-status">
                            ${statusTag}
                            <span class="match-time-val">${m.date} ${m.time}</span>
                        </div>
                    </td>
                    <td class="text-center" style="font-weight: 600; color: var(--accent-teal);">
                        ${m.group}조
                    </td>
                    <td class="text-right">
                        <div class="team-col-box team-left">
                            <span class="team-flag-mini">${t1.flag}</span>
                            <span class="team-name">${m.team1}</span>
                        </div>
                    </td>
                    <td class="text-center">
                        ${scoreDisplay}
                    </td>
                    <td class="text-left">
                        <div class="team-col-box">
                            <span class="team-flag-mini">${t2.flag}</span>
                            <span class="team-name">${m.team2}</span>
                        </div>
                    </td>
                    <td style="color: var(--text-secondary); font-size: 0.85rem;">
                        <i class="fa-solid fa-location-dot" style="margin-right: 5px;"></i>${m.stadium}
                    </td>
                </tr>
            `;
        }).join("");
    }

    dateFilter.addEventListener("change", renderSchedule);
    groupFilter.addEventListener("change", renderSchedule);

    // ==========================================
    // 6. 조별 리그 순위 렌더링
    // ==========================================
    function renderStandings() {
        const groupsContainer = document.getElementById("groups-container");
        
        // 조 목록 구하기 (A~L)
        const groupLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
        
        groupsContainer.innerHTML = groupLetters.map(letter => {
            // 해당 조 팀들만 필터링 후 순위 정렬 (승점 -> 득실차 -> 득점순)
            const groupTeams = Object.keys(teams)
                .filter(name => teams[name].group === letter)
                .map(name => ({ name, ...teams[name] }))
                .sort((a, b) => {
                    if (b.pts !== a.pts) return b.pts - a.pts;
                    const gdA = a.gf - a.ga;
                    const gdB = b.gf - b.ga;
                    if (gdB !== gdA) return gdB - gdA;
                    return b.gf - a.gf;
                });

            const rows = groupTeams.map((t, idx) => {
                const gd = t.gf - t.ga;
                const gdSign = gd > 0 ? `+${gd}` : gd;
                return `
                    <tr>
                        <td class="highlight-cell">${idx + 1}</td>
                        <td class="team-name-cell">
                            <span class="team-flag-mini">${t.flag}</span>
                            <span>${t.name}</span>
                        </td>
                        <td>${t.p}</td>
                        <td>${t.w}</td>
                        <td>${t.d}</td>
                        <td>${t.l}</td>
                        <td>${gdSign}</td>
                        <td class="highlight-cell" style="color:var(--accent-teal)">${t.pts}</td>
                    </tr>
                `;
            }).join("");

            return `
                <div class="group-card">
                    <div class="group-title">
                        <span>Group ${letter}</span>
                        <i class="fa-solid fa-circle-chevron-right" style="font-size:0.9rem; color:var(--text-muted)"></i>
                    </div>
                    <table class="group-table">
                        <thead>
                            <tr>
                                <th style="width: 30px;">#</th>
                                <th style="text-align: left;">팀</th>
                                <th>경기</th>
                                <th>승</th>
                                <th>무</th>
                                <th>패</th>
                                <th>득실</th>
                                <th>승점</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rows}
                        </tbody>
                    </table>
                </div>
            `;
        }).join("");
    }

    // ==========================================
    // 7. 객관적 전력 비교 & 경기 시뮬레이터
    // ==========================================
    const t1Select = document.getElementById("team1-select");
    const t2Select = document.getElementById("team2-select");
    const t1FlagDisp = document.getElementById("team1-flag-display");
    const t2FlagDisp = document.getElementById("team2-flag-display");

    // 셀렉트 박스 팀 리스트 채우기
    function initCompareSelectors() {
        const sortedTeamNames = Object.keys(teams).sort();
        
        const optionsHTML = sortedTeamNames.map(name => {
            return `<option value="${name}">${teams[name].flag} ${name}</option>`;
        }).join("");

        t1Select.innerHTML = optionsHTML;
        t2Select.innerHTML = optionsHTML;

        // 초기 기본값 설정
        t1Select.value = "대한민국";
        t2Select.value = "일본";

        updateCompareDisplay();
    }

    function updateCompareDisplay() {
        const name1 = t1Select.value;
        const name2 = t2Select.value;
        
        const t1 = teams[name1];
        const t2 = teams[name2];

        // 국기 업데이트
        t1FlagDisp.innerHTML = `<span style="font-size: 2.2rem;">${t1.flag}</span>`;
        t2FlagDisp.innerHTML = `<span style="font-size: 2.2rem;">${t2.flag}</span>`;

        // 텍스트 라벨 변경
        document.getElementById("team1-prob-name").innerText = name1;
        document.getElementById("team2-prob-name").innerText = name2;

        // 세부 전력 리스트 렌더링
        const statsList = document.getElementById("stats-compare-list");
        const statsKeys = [
            { label: "FIFA 랭킹 (낮을수록 우수)", key: "rank", invert: true },
            { label: "공격력 (Attack)", key: "att" },
            { label: "미드필더 (Midfield)", key: "mid" },
            { label: "수비력 (Defense)", key: "def" },
            { label: "속도 (Speed)", key: "spd" },
            { label: "피지컬 (Physics)", key: "phy" }
        ];

        statsList.innerHTML = statsKeys.map(s => {
            let val1 = t1[s.key];
            let val2 = t2[s.key];

            let ratio1 = 50;
            let ratio2 = 50;

            if (s.invert) {
                // 랭킹 비교 (1위가 더 좋음)
                const sum = val1 + val2;
                ratio1 = Math.round((val2 / sum) * 100);
                ratio2 = 100 - ratio1;
            } else {
                const sum = val1 + val2;
                ratio1 = Math.round((val1 / sum) * 100);
                ratio2 = 100 - ratio1;
            }

            return `
                <div class="compare-stat-row">
                    <div class="stat-header">
                        <span style="color:var(--accent-teal);">${val1}</span>
                        <span>${s.label}</span>
                        <span style="color:var(--accent-gold);">${val2}</span>
                    </div>
                    <div class="stat-bar-container">
                        <div class="compare-bar bar-team1" style="width: ${ratio1}%"></div>
                        <div class="compare-bar bar-team2" style="width: ${ratio2}%"></div>
                    </div>
                </div>
            `;
        }).join("") + `
            <div class="profile-compare-grid">
                <div class="profile-box">
                    <div class="p-item"><div class="p-lbl">핵심 스타</div><div class="p-val">${t1.star}</div></div>
                    <div class="p-item" style="margin-top:0.75rem;"><div class="p-lbl">팀 특징</div><div class="p-val">${t1.stat}</div></div>
                </div>
                <div class="profile-box team2-profile">
                    <div class="p-item"><div class="p-lbl">핵심 스타</div><div class="p-val">${t2.star}</div></div>
                    <div class="p-item" style="margin-top:0.75rem;"><div class="p-lbl">팀 특징</div><div class="p-val">${t2.stat}</div></div>
                </div>
            </div>
        `;

        // SVG 레이더 차트 렌더링
        renderRadarChart(t1, t2);

        // 승률 게이지 업데이트 (시뮬레이터 이전 사전 예측치)
        updatePredictionPercentages(t1, t2);

        // 결과 영역 숨기기
        document.getElementById("sim-result-panel").classList.add("hidden");
    }

    function renderRadarChart(t1, t2) {
        const container = document.getElementById("radar-chart-container");
        const width = 300;
        const height = 300;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = 100;

        // 능력치 항목 5개
        const stats = ["att", "mid", "def", "spd", "phy"];
        const numStats = stats.length;
        const angleStep = (Math.PI * 2) / numStats;

        // 가이드 백그라운드 폴리곤 다각형 생성 (100, 80, 60, 40)
        let backgroundPolygons = "";
        for (let level = 5; level >= 1; level--) {
            const currentRadius = radius * (level / 5);
            let points = [];
            for (let i = 0; i < numStats; i++) {
                const angle = i * angleStep - Math.PI / 2; // 상단부터 시작
                const x = centerX + Math.cos(angle) * currentRadius;
                const y = centerY + Math.sin(angle) * currentRadius;
                points.push(`${x},${y}`);
            }
            backgroundPolygons += `<polygon points="${points.join(" ")}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" />`;
        }

        // 라벨 생성
        const labelMap = { att: "공격", mid: "미드", def: "수비", spd: "속도", phy: "피지컬" };
        let labelsSVG = "";
        for (let i = 0; i < numStats; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const x = centerX + Math.cos(angle) * (radius + 22);
            const y = centerY + Math.sin(angle) * (radius + 10);
            labelsSVG += `<text x="${x}" y="${y}" fill="var(--text-secondary)" font-size="11" font-weight="600" text-anchor="middle" dominant-baseline="middle">${labelMap[stats[i]]}</text>`;
        }

        // 축 선 생성
        let axisLines = "";
        for (let i = 0; i < numStats; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            axisLines += `<line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-width="1.5" />`;
        }

        // 팀 1 능력치 다각형
        let t1Points = [];
        for (let i = 0; i < numStats; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const normalizedVal = (t1[stats[i]] / 100) * radius;
            const x = centerX + Math.cos(angle) * normalizedVal;
            const y = centerY + Math.sin(angle) * normalizedVal;
            t1Points.push(`${x},${y}`);
        }
        const t1Polygon = `<polygon points="${t1Points.join(" ")}" fill="rgba(0, 242, 254, 0.25)" stroke="var(--accent-teal)" stroke-width="2" />`;

        // 팀 2 능력치 다각형
        let t2Points = [];
        for (let i = 0; i < numStats; i++) {
            const angle = i * angleStep - Math.PI / 2;
            const normalizedVal = (t2[stats[i]] / 100) * radius;
            const x = centerX + Math.cos(angle) * normalizedVal;
            const y = centerY + Math.sin(angle) * normalizedVal;
            t2Points.push(`${x},${y}`);
        }
        const t2Polygon = `<polygon points="${t2Points.join(" ")}" fill="rgba(251, 191, 36, 0.25)" stroke="var(--accent-gold)" stroke-width="2" />`;

        // 최종 SVG 조립
        container.innerHTML = `
            <svg class="radar-chart" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
                ${backgroundPolygons}
                ${axisLines}
                ${t1Polygon}
                ${t2Polygon}
                ${labelsSVG}
            </svg>
        `;
    }

    function updatePredictionPercentages(t1, t2) {
        // 능력치 가중 계산을 통한 객관적 승률 도출
        const score1 = (t1.att * 0.4) + (t1.mid * 0.3) + (t1.def * 0.3) - (t1.rank * 0.1);
        const score2 = (t2.att * 0.4) + (t2.mid * 0.3) + (t2.def * 0.3) - (t2.rank * 0.1);

        const diff = score1 - score2;
        
        let p1 = 40;
        let p2 = 40;
        let draw = 20;

        if (diff > 0) {
            // 팀 1 우세
            const boost = Math.min(Math.round(diff * 1.5), 35);
            p1 += boost;
            p2 -= Math.round(boost * 0.8);
            draw = 100 - p1 - p2;
        } else if (diff < 0) {
            // 팀 2 우세
            const boost = Math.min(Math.round(Math.abs(diff) * 1.5), 35);
            p2 += boost;
            p1 -= Math.round(boost * 0.8);
            draw = 100 - p1 - p2;
        }

        // 게이지 UI 업데이트
        const seg1 = document.querySelector(".team1-segment");
        const segD = document.querySelector(".draw-segment");
        const seg2 = document.querySelector(".team2-segment");

        seg1.style.width = `${p1}%`;
        seg1.innerText = `${p1}%`;
        segD.style.width = `${draw}%`;
        segD.innerText = `${draw}%`;
        seg2.style.width = `${p2}%`;
        seg2.innerText = `${p2}%`;

        // 로컬 보관
        t1Select.dataset.prob = p1;
        t2Select.dataset.prob = p2;
    }

    // 시뮬레이터 실행 로직
    document.getElementById("btn-simulate").addEventListener("click", () => {
        const name1 = t1Select.value;
        const name2 = t2Select.value;

        if (name1 === name2) {
            alert("동일한 팀 간의 시뮬레이션은 실행할 수 없습니다. 서로 다른 팀을 선택해 주세요!");
            return;
        }

        const t1 = teams[name1];
        const t2 = teams[name2];

        // 득점 계산 로직 (공격 수치 + 난수)
        // 기본 득점 분포는 포아송 분포 근사
        const lambda1 = Math.max(0.5, (t1.att / t2.def) * 1.4 + (Math.random() - 0.5));
        const lambda2 = Math.max(0.5, (t2.att / t1.def) * 1.4 + (Math.random() - 0.5));

        const score1 = Math.round(lambda1 + (Math.random() * 0.5));
        const score2 = Math.round(lambda2 + (Math.random() * 0.5));

        // 점수 보드 바인딩
        document.getElementById("sim-t1-name").innerText = name1;
        document.getElementById("sim-t1-score").innerText = score1;
        document.getElementById("sim-t2-name").innerText = name2;
        document.getElementById("sim-t2-score").innerText = score2;

        // 매치 텍스트 스토리 생성 (한국어)
        let story = "";
        const totalScore = score1 + score2;
        
        if (score1 > score2) {
            // 팀 1 승리
            const keyPlayers = [t1.star];
            story = `<strong>[경기 종료] ${name1} 승리!</strong><br>`;
            if (score1 - score2 >= 3) {
                story += `🔥 ${name1}이 중원 압박과 ${keyPlayers[0]}의 원맨쇼에 힘입어 ${name2}을 상대로 압도적인 ${score1}:${score2} 대승을 이끌어 냈습니다! `;
            } else {
                story += `⚡ 치열한 혈투 끝에 ${name1}이 후반 막판 터진 ${keyPlayers[0]}의 결승골에 힘입어 ${score1}:${score2}로 승리하며 강팀의 면모를 보여주었습니다. `;
            }
            story += `${name2}은 공격 전개에 어려움을 겪으며 아쉬운 패배를 받아들여야 했습니다.`;
        } else if (score2 > score1) {
            // 팀 2 승리
            const keyPlayers = [t2.star];
            story = `<strong>[경기 종료] ${name2} 승리!</strong><br>`;
            if (score2 - score1 >= 3) {
                story += `🔥 경기 주도권을 완전히 잡은 ${name2}이 ${keyPlayers[0]}의 환상적인 멀티골을 앞세워 ${name1}을 상대로 ${score2}:${score1} 대승을 완벽하게 완성했습니다. `;
            } else {
                story += `⚡ 경기 종반 긴박한 공방전 속에서 ${name2}의 스타 ${keyPlayers[0]} 선수가 기회를 놓치지 않고 침착하게 골망을 흔들며 ${score2}:${score1} 한 골 차 신승을 따냈습니다. `;
            }
            story += `${name1}은 경기 막판 골대를 강타하는 등 불운이 겹치며 승점을 가져가지 못했습니다.`;
        } else {
            // 무승부
            story = `<strong>[경기 종료] 치열한 무승부!</strong><br>`;
            if (score1 === 0) {
                story += `🛡️ 두 팀 모두 견고한 전술적 수비벽을 치며 팽팽히 맞섰습니다. ${name1}의 강력한 수비진과 ${name2}의 집중력 있는 골키퍼 선방쇼 속에 최종 0:0 득점 없이 무승부로 경기가 마감되었습니다.`;
            } else {
                story += `⚔️ 관중들을 열광시킨 골 폭풍이었습니다! 양 팀은 공격을 주고받으며 박진감 넘치는 경기를 펼쳤으나 최종 스코어 ${score1}:${score1}로 비기며 승점 1점씩을 나누어 가졌습니다. `;
                story += `${name1}의 ${t1.star}과 ${name2}의 ${t2.star}이 모두 득점에 성공하며 명성에 걸맞은 활약을 보여줬습니다.`;
            }
        }

        document.getElementById("sim-match-story").innerHTML = story;
        document.getElementById("sim-result-panel").classList.remove("hidden");
    });

    t1Select.addEventListener("change", updateCompareDisplay);
    t2Select.addEventListener("change", updateCompareDisplay);

    // ==========================================
    // 8. 초기 구동 실행기
    // ==========================================
    renderDashboard();
    renderSchedule();
    renderStandings();
    initCompareSelectors();
});
