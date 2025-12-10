// LiveWith ESG 기부금 마케팅 팝업
// 사용법: corporate-strategy 메인 페이지에 이 스크립트를 추가하세요

(function() {
    'use strict';
    
    // 팝업이 이미 표시되었는지 확인 (세션 동안 한 번만 표시)
    const popupShown = sessionStorage.getItem('livewithPopupShown');
    if (popupShown) return;
    
    // 페이지 로드 완료 후 팝업 표시
    function showPopup() {
        const popupHTML = `
            <div id="livewith-popup-overlay" style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.6);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            ">
                <div id="livewith-popup" style="
                    background: white;
                    border-radius: 20px;
                    padding: 40px;
                    max-width: 500px;
                    width: 90%;
                    max-height: 90vh;
                    overflow-y: auto;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                    position: relative;
                    animation: slideUp 0.3s ease;
                ">
                    <button id="livewith-popup-close" style="
                        position: absolute;
                        top: 15px;
                        right: 15px;
                        background: none;
                        border: none;
                        font-size: 24px;
                        cursor: pointer;
                        color: #666;
                        width: 30px;
                        height: 30px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 50%;
                        transition: all 0.3s ease;
                    ">×</button>
                    
                    <div style="text-align: center; margin-bottom: 20px;">
                        <h2 style="
                            color: #0f172a;
                            font-size: 1.8em;
                            margin-bottom: 10px;
                            font-weight: 700;
                        ">기부금으로 마케팅하시나요?</h2>
                        <p style="color: #4b5563; font-size: 1em; line-height: 1.6;">
                            마케팅비를 기부금으로 전환하면<br>
                            <strong style="color: #f4b000;">ESG 지표 개선 + 세제 혜택 + 브랜드 강화</strong>를<br>
                            동시에 달성할 수 있습니다.
                        </p>
                    </div>
                    
                    <div style="
                        background: linear-gradient(135deg, #fff5d9 0%, #fefefe 100%);
                        padding: 20px;
                        border-radius: 12px;
                        margin: 20px 0;
                        border-left: 4px solid #f4b000;
                    ">
                        <h3 style="
                            color: #0f172a;
                            font-size: 1.2em;
                            margin-bottom: 15px;
                            font-weight: 600;
                        ">LiveWith ESG 원스톱 솔루션</h3>
                        <ul style="
                            list-style: none;
                            padding: 0;
                            margin: 0;
                            color: #1e293b;
                            line-height: 1.8;
                        ">
                            <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                                <span style="position: absolute; left: 0; color: #f4b000; font-weight: bold;">✓</span>
                                마케팅비 → 기부금 전환으로 영업이익 개선
                            </li>
                            <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                                <span style="position: absolute; left: 0; color: #f4b000; font-weight: bold;">✓</span>
                                ESG 지표 향상 및 세제 혜택
                            </li>
                            <li style="padding: 5px 0; padding-left: 25px; position: relative;">
                                <span style="position: absolute; left: 0; color: #f4b000; font-weight: bold;">✓</span>
                                투명한 집행과 보고로 신뢰 강화
                            </li>
                        </ul>
                    </div>
                    
                    <div style="
                        display: flex;
                        gap: 10px;
                        margin-top: 25px;
                        flex-wrap: wrap;
                    ">
                        <a href="https://synitart.github.io/corporate-strategy/LiveWith/" 
                           target="_blank"
                           style="
                            flex: 1;
                            min-width: 120px;
                            padding: 12px 20px;
                            background: #f4b000;
                            color: white;
                            text-decoration: none;
                            border-radius: 10px;
                            text-align: center;
                            font-weight: 600;
                            transition: all 0.3s ease;
                            display: inline-block;
                        " 
                        onmouseover="this.style.background='#fef08a'; this.style.color='#0f172a';"
                        onmouseout="this.style.background='#f4b000'; this.style.color='white';">
                            자세히 보기
                        </a>
                        <button id="livewith-popup-close-btn" style="
                            flex: 1;
                            min-width: 120px;
                            padding: 12px 20px;
                            background: #e5e7eb;
                            color: #4b5563;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            font-weight: 600;
                            transition: all 0.3s ease;
                        "
                        onmouseover="this.style.background='#d1d5db';"
                        onmouseout="this.style.background='#e5e7eb';">
                            나중에 보기
                        </button>
                    </div>
                </div>
            </div>
            
            <style>
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideUp {
                    from { 
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to { 
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                
                #livewith-popup-close:hover {
                    background: #f3f4f6 !important;
                    color: #0f172a !important;
                }
            </style>
        `;
        
        // 팝업을 body에 추가
        document.body.insertAdjacentHTML('beforeend', popupHTML);
        
        // 팝업 닫기 함수
        function closePopup() {
            const overlay = document.getElementById('livewith-popup-overlay');
            if (overlay) {
                overlay.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    overlay.remove();
                    sessionStorage.setItem('livewithPopupShown', 'true');
                }, 300);
            }
        }
        
        // 닫기 버튼 이벤트
        document.getElementById('livewith-popup-close').addEventListener('click', closePopup);
        document.getElementById('livewith-popup-close-btn').addEventListener('click', closePopup);
        
        // 오버레이 클릭 시 닫기
        document.getElementById('livewith-popup-overlay').addEventListener('click', function(e) {
            if (e.target.id === 'livewith-popup-overlay') {
                closePopup();
            }
        });
        
        // ESC 키로 닫기
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && document.getElementById('livewith-popup-overlay')) {
                closePopup();
            }
        });
    }
    
    // DOM이 로드된 후 팝업 표시
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(showPopup, 500);
        });
    } else {
        setTimeout(showPopup, 500);
    }
})();

