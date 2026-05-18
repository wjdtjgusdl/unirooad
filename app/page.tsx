import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            <span>교환학생 전용 플랫폼</span>
          </div>
          
          <h1 className={styles.heroTitle}>
            교환학생의
            <br />
            <span className={styles.cursiveText}>모든 것</span>, 유니로드
          </h1>
          
          <p className={styles.heroSubtitle}>
            정보 탐색부터 중고거래, 티켓 양도, 커뮤니티까지.
            <span>교환학생만을 위한 공간이 생겼어요.</span>
          </p>
          
          <div className={styles.btnGroup}>
            <a href="#download" className={styles.btnPrimary}>
              <span>📱 앱 다운로드</span>
            </a>
            <a href="#services" className={styles.btnSecondary}>
              <span>서비스 둘러보기 &rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section id="services" className={styles.journeySection}>
        <h2 className={styles.journeyTitle}>교환학생 전체 여정에서 함께해요</h2>
        
        <div className={styles.timeline}>
          {/* Connecting Lines */}
          <div className={`${styles.connector} ${styles.connector1}`}></div>
          <div className={`${styles.connector} ${styles.connector2}`}></div>
          
          {/* Stage 1 */}
          <div className={`${styles.stage} ${styles.stageBlue}`}>
            <div className={styles.iconWrapper}>📋</div>
            <h3 className={styles.stageTitle}>파견 준비 중</h3>
            <div className={styles.stageList}>
              <div className={styles.stageItem}>파견교 정보 탐색</div>
              <div className={styles.stageItem}>비자 가이드</div>
              <div className={styles.stageItem}>출국 전 체크리스트</div>
              <div className={styles.stageItem}>중고 거래</div>
            </div>
          </div>
          
          {/* Stage 2 */}
          <div className={`${styles.stage} ${styles.stageGreen}`}>
            <div className={styles.iconWrapper}>✈️</div>
            <h3 className={styles.stageTitle}>파견 중</h3>
            <div className={styles.stageList}>
              <div className={styles.stageItem}>커뮤니티</div>
              <div className={styles.stageItem}>동행 구하기</div>
              <div className={styles.stageItem}>가계부</div>
              <div className={styles.stageItem}>티켓 양도</div>
            </div>
          </div>
          
          {/* Stage 3 */}
          <div className={`${styles.stage} ${styles.stageOrange}`}>
            <div className={styles.iconWrapper}>🏠</div>
            <h3 className={styles.stageTitle}>귀국 전</h3>
            <div className={styles.stageList}>
              <div className={styles.stageItem}>중고 거래</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className={styles.featureSection}>
        
        {/* Feature 1: Info Search */}
        <div className={styles.featureBlock}>
          <div className={styles.featureTextCol}>
            <span className={styles.sectionLabel}>정보 탐색</span>
            <h2 className={styles.featureTitle}>
              교환학생 준비,
              <br />
              이제 한 곳에서
            </h2>
            <p className={styles.featureDesc}>
              파견교 정보, 비자 가이드, 출국 전 체크리스트까지.
              교환학생 여정의 모든 단계를 안내해요.
            </p>
            <div className={styles.featureList}>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>🏫</span>
                <span>파견교별 기숙사 · 수업 · 후기 정보</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>📋</span>
                <span>국가별 비자 신청 과정 단계별 안내</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>✅</span>
                <span>국가별 출국 전 체크리스트</span>
              </div>
            </div>
          </div>
          
          <div className={styles.featureMockupCol}>
            <div className={`${styles.mockupContainer} ${styles.blueBg}`}>
              {/* Mockup Card 1 */}
              <div className={`${styles.card} ${styles.schoolCard}`}>
                <div className={styles.schoolHeader}>
                  <span className={styles.schoolFlag}>DE</span>
                  <span>뮌헨 공과대학교</span>
                </div>
                <div className={styles.schoolMetrics}>
                  <div className={styles.metricBox}>
                    <span className={styles.metricLabel}>기숙사비</span>
                    <span className={styles.metricValue}>€300~450</span>
                  </div>
                  <div className={styles.metricBox}>
                    <span className={styles.metricLabel}>파견 인원</span>
                    <span className={styles.metricValue}>234명</span>
                  </div>
                </div>
              </div>
              
              {/* Mockup Card 2 */}
              <div className={`${styles.card} ${styles.visaCard}`}>
                <span className={styles.cardTitle}>비자 신청 과정</span>
                <div className={styles.stepsList}>
                  <div className={styles.stepRow}>
                    <span className={styles.stepNum}>1</span>
                    <span className={styles.stepText}>D-비자 신청</span>
                  </div>
                  <div className={styles.stepRow}>
                    <span className={styles.stepNum}>2</span>
                    <span className={styles.stepText}>APS 학력인증서 준비</span>
                  </div>
                  <div className={styles.stepRow}>
                    <span className={`${styles.stepNum} ${styles.stepNumInactive}`}>3</span>
                    <span className={`${styles.stepText} ${styles.stepTextInactive}`}>대사관 예약</span>
                  </div>
                </div>
              </div>
              
              {/* Mockup Card 3 */}
              <div className={`${styles.card} ${styles.blogCard}`}>
                <div className={styles.blogHeader}>
                  <span>📝 블로그 후기</span>
                </div>
                <h4 className={styles.blogTitle}>
                  베를린 자유대 비자 신청부터 입학까지 완전 정리
                </h4>
                <div className={styles.blogFooter}>
                  <span>여행하는 대학생</span>
                  <span>·</span>
                  <span>2026.02.25</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Used Trading */}
        <div className={`${styles.featureBlock} ${styles.featureBlockReverse}`}>
          <div className={styles.featureTextCol}>
            <span className={styles.sectionLabel}>중고 거래</span>
            <h2 className={styles.featureTitle}>
              초기 정착 물품,
              <br />
              선배에게 받아요
            </h2>
            <p className={styles.featureDesc}>
              초기 정착 물품을 교환학생 선배로부터 한 번에, 안전하게 거래해요.
            </p>
            <div className={styles.featureList}>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>📦</span>
                <span>귀국 전 살림 일괄 양도</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>🛡️</span>
                <span>인증된 교환학생 간 안전 거래</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>💬</span>
                <span>채팅으로 바로 연결</span>
              </div>
            </div>
          </div>
          
          <div className={styles.featureMockupCol}>
            <div className={`${styles.mockupContainer} ${styles.yellowBg}`}>
              {/* Mockup Card 1 */}
              <div className={`${styles.card} ${styles.schoolCard}`}>
                <div className={styles.productHeader}>
                  <div className={styles.productTitleSection}>
                    <span className={styles.productTitle}>독일 아산부르크 중고 물품</span>
                    <span className={styles.productSub}>DE 독일 · 26-2학기</span>
                  </div>
                  <span className={styles.productIcon}>📦</span>
                </div>
                <div>
                  <span className={styles.ddayBadge}>⚡ 귀국 D-18</span>
                </div>
                <div className={styles.price}>210,000원</div>
              </div>
              
              {/* Mockup Card 2 */}
              <div className={`${styles.card} ${styles.profileCard}`}>
                <div className={styles.profileInfo}>
                  <div className={styles.avatar}>M</div>
                  <div className={styles.profileNameDetails}>
                    <div className={styles.profileName}>
                      <span>may.be</span>
                      <span className={styles.verified}>✓ 인증</span>
                    </div>
                    <span className={styles.profileMeta}>응답률 92%</span>
                  </div>
                </div>
                <button className={styles.chatBtn}>채팅</button>
              </div>
              
              {/* Mockup Card 3 */}
              <div className={`${styles.card} ${styles.itemsListCard}`}>
                <span className={styles.cardTitle}>품목 목록</span>
                <div className={styles.tagsContainer}>
                  <span className={styles.itemTag}>전기포트</span>
                  <span className={styles.itemTag}>냄비 × 2</span>
                  <span className={styles.itemTag}>이불세트</span>
                  <span className={styles.itemTag}>브리타</span>
                  <span className={styles.itemTag}>+6개</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 3: Community */}
        <div className={styles.featureBlock}>
          <div className={styles.featureTextCol}>
            <span className={styles.sectionLabel}>커뮤니티</span>
            <h2 className={styles.featureTitle}>
              같은 교환학생들과
              <br />
              서로 나눠요
            </h2>
            <p className={styles.featureDesc}>
              같은 교환학생들과 서로 정보를 나누고 여행 동행도 구해요.
            </p>
            <div className={styles.featureList}>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>💬</span>
                <span>파견지별 커뮤니티 게시판</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>👥</span>
                <span>여행 동행 구하기</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>🎓</span>
                <span>선배 멘토링 연결</span>
              </div>
            </div>
          </div>
          
          <div className={styles.featureMockupCol}>
            <div className={`${styles.mockupContainer} ${styles.greenBg}`}>
              {/* Mockup Card 1 */}
              <div className={`${styles.card} ${styles.communityPostList}`}>
                <span className={styles.cardTitle}>💬 자유게시판</span>
                <div className={styles.postItem}>
                  <span className={styles.postTitle}>독일 마트 일요일 문 닫는다는게 진짜예요??</span>
                </div>
                <div className={styles.postItem}>
                  <span className={styles.postTitle}>뮌헨 기숙사 추첨 결과 언제 나오나요</span>
                </div>
                <div className={styles.postItem}>
                  <span className={styles.postTitle}>도이칠란트 티켓 진짜 혜자임 ㅋㅋ</span>
                </div>
              </div>
              
              {/* Mockup Card 2 */}
              <div className={`${styles.card} ${styles.companionCard}`}>
                <div className={styles.companionInfo}>
                  <span className={styles.cardTitle}>👥 동행 구하기</span>
                  <span className={styles.companionTitle}>프라하 2박 3일 동행 구해요</span>
                  <span className={styles.companionMeta}>6월 1일~3일 · 현재 2/4명</span>
                </div>
                <button className={styles.joinBtn}>참여</button>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 4: Ticket Transfer */}
        <div className={`${styles.featureBlock} ${styles.featureBlockReverse}`}>
          <div className={styles.featureTextCol}>
            <span className={styles.sectionLabel}>티켓 양도</span>
            <h2 className={styles.featureTitle}>
              급하게 양도해야
              <br />
              할 때도 빠르게
            </h2>
            <p className={styles.featureDesc}>
              미술관, 관광 티켓, 항공권까지 급하게 양도해야 할 때 유니로드에서 빠르게.
            </p>
            <div className={styles.featureList}>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>🎫</span>
                <span>콘서트 · 기차 · 항공 · 관광 티켓</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>⚡</span>
                <span>급양도 태그로 빠른 매칭</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>💰</span>
                <span>원가 대비 할인가 표시</span>
              </div>
            </div>
          </div>
          
          <div className={styles.featureMockupCol}>
            <div className={`${styles.mockupContainer} ${styles.purpleBg}`}>
              {/* Concert Ticket */}
              <div className={`${styles.card} ${styles.ticketCard}`}>
                <div className={styles.ticketHeader}>
                  <span className={`${styles.ticketTag} ${styles.tagConcert}`}>🎫 콘서트</span>
                  <span className={`${styles.ticketTag} ${styles.tagExpress}`}>⚡ 급양도</span>
                </div>
                <span className={styles.ticketTitle}>뮌헨 Coldplay 콘서트 티켓</span>
                <span className={styles.ticketSub}>5월 24일 (토) · 2매</span>
                <div className={styles.ticketPriceRow}>
                  <span className={styles.ticketPrice}>€85 / 1매</span>
                  <span className={styles.strikethrough}>원가 €120</span>
                </div>
              </div>
              
              {/* Train Ticket */}
              <div className={`${styles.card} ${styles.ticketCard}`}>
                <div className={styles.ticketHeader}>
                  <span className={`${styles.ticketTag} ${styles.tagTrain}`}>🚆 기차</span>
                </div>
                <span className={styles.ticketTitle}>파리→암스테르담 Thalys</span>
                <span className={styles.ticketSub}>6월 1일 · ✏️ 이름변경 가능</span>
                <div className={styles.ticketPriceRow}>
                  <span className={styles.ticketPrice}>€62</span>
                </div>
              </div>
              
              {/* Flight Ticket */}
              <div className={`${styles.card} ${styles.ticketCard}`}>
                <div className={styles.ticketHeader}>
                  <span className={`${styles.ticketTag} ${styles.tagFlight}`}>✈️ 항공</span>
                </div>
                <span className={styles.ticketTitle}>바르셀로나→로마 항공권</span>
                <span className={styles.ticketSub}>5월 30일 · ✏️ 이름변경 가능</span>
                <div className={styles.ticketPriceRow}>
                  <span className={styles.ticketPrice}>€110</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 5: Budget/Account Book */}
        <div className={styles.featureBlock}>
          <div className={styles.featureTextCol}>
            <span className={styles.sectionLabel}>가계부</span>
            <h2 className={styles.featureTitle}>
              생활비를
              <br />
              한눈에 관리
            </h2>
            <p className={styles.featureDesc}>
              교환학생 기간 동안 생활비를 한눈에 관리하세요. 환율 환산까지 자동으로.
            </p>
            <div className={styles.featureList}>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>💰</span>
                <span>카테고리별 지출 기록</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>💱</span>
                <span>실시간 환율 자동 환산</span>
              </div>
              <div className={styles.listItem}>
                <span className={styles.listIcon}>📊</span>
                <span>월별 예산 설정 및 관리</span>
              </div>
            </div>
          </div>
          
          <div className={styles.featureMockupCol}>
            <div className={`${styles.mockupContainer} ${styles.yellowBg}`}>
              {/* Budget Progress Card */}
              <div className={`${styles.card} ${styles.schoolCard}`}>
                <div className={styles.budgetCardHeader}>
                  <span className={styles.productTitle}>5월 지출</span>
                  <span className={styles.productSub}>예산 €800</span>
                </div>
                <div className={styles.progressBarContainer}>
                  <div className={styles.progressBarFill} style={{ width: "62%" }}></div>
                </div>
                <div className={styles.budgetCardFooter}>
                  <span style={{ color: "var(--primary-blue)", fontWeight: "700" }}>€497 사용</span>
                  <span style={{ color: "#8e8e93" }}>€303 남음</span>
                </div>
              </div>
              
              {/* Category Expense Card */}
              <div className={`${styles.card} ${styles.schoolCard}`}>
                <span className={styles.cardTitle}>카테고리별 지출</span>
                <div className={styles.categoryExpenseList}>
                  <div className={styles.categoryExpenseItem}>
                    <div className={styles.categoryExpenseLabel}>
                      <span>🍽️</span>
                      <span>식비</span>
                    </div>
                    <div className={styles.categoryExpenseValue}>
                      <span>€187</span>
                      <span className={styles.approxWon}>≈ 277,000원</span>
                    </div>
                  </div>
                  
                  <div className={styles.categoryExpenseItem}>
                    <div className={styles.categoryExpenseLabel}>
                      <span>🚌</span>
                      <span>교통</span>
                    </div>
                    <div className={styles.categoryExpenseValue}>
                      <span>€29</span>
                      <span className={styles.approxWon}>≈ 43,000원</span>
                    </div>
                  </div>
                  
                  <div className={styles.categoryExpenseItem}>
                    <div className={styles.categoryExpenseLabel}>
                      <span>✈️</span>
                      <span>여행</span>
                    </div>
                    <div className={styles.categoryExpenseValue}>
                      <span>€210</span>
                      <span className={styles.approxWon}>≈ 311,000원</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Feature 6: Trust / Verification (Full screen dark section) */}
      <section className={styles.darkSection}>
        <div className={styles.darkSectionContent}>
          <div className={styles.featureTextCol}>
            <span className={styles.sectionLabel} style={{ color: "#5e84ff" }}>교환학생 전용</span>
            <h2 className={styles.whiteTitle}>
              아무나
              <br />
              들어올 수
              <br />
              없어요
            </h2>
            <p className={styles.lightDesc}>
              교환학생 인증을 완료한 사람만 이용할 수 있어요. 그래서 더 안전하고, 더 믿을 수 있어요.
            </p>
            <ul className={styles.darkBulletList}>
              <li className={styles.darkBulletItem}>
                <span className={styles.bulletDot}></span>
                <span>교환학생 신분 인증 필수</span>
              </li>
              <li className={styles.darkBulletItem}>
                <span className={styles.bulletDot}></span>
                <span>파견 학교 · 학기 정보 공개</span>
              </li>
              <li className={styles.darkBulletItem}>
                <span className={styles.bulletDot}></span>
                <span>인증된 사용자 간 안전 거래</span>
              </li>
            </ul>
          </div>
          
          <div className={styles.darkMockupCol}>
            <div className={styles.darkMockupContainer}>
              {/* User 1 */}
              <div className={styles.darkCard}>
                <div className={styles.darkProfileInfo}>
                  <div className={styles.darkAvatar} style={{ backgroundColor: "#2e3f7f" }}>DE</div>
                  <div className={styles.darkProfileNameDetails}>
                    <span className={styles.darkProfileName}>may.be</span>
                    <span className={styles.darkProfileMeta}>독일 아산부르크대 · 26-2학기</span>
                  </div>
                </div>
                <div className={styles.darkVerifiedBadge}>
                  <span>✓</span>
                  <span>인증</span>
                </div>
              </div>
              
              {/* User 2 */}
              <div className={styles.darkCard}>
                <div className={styles.darkProfileInfo}>
                  <div className={styles.darkAvatar} style={{ backgroundColor: "#2d7054" }}>FR</div>
                  <div className={styles.darkProfileNameDetails}>
                    <span className={styles.darkProfileName}>파리언니</span>
                    <span className={styles.darkProfileMeta}>프랑스 파리 시테대 · 26-1학기</span>
                  </div>
                </div>
                <div className={styles.darkVerifiedBadge}>
                  <span>✓</span>
                  <span>인증</span>
                </div>
              </div>
              
              {/* User 3 */}
              <div className={styles.darkCard}>
                <div className={styles.darkProfileInfo}>
                  <div className={styles.darkAvatar} style={{ backgroundColor: "#a16207" }}>ES</div>
                  <div className={styles.darkProfileNameDetails}>
                    <span className={styles.darkProfileName}>barcelona_log</span>
                    <span className={styles.darkProfileMeta}>스페인 바르셀로나대 · 25-2학기</span>
                  </div>
                </div>
                <div className={styles.darkVerifiedBadge}>
                  <span>✓</span>
                  <span>인증</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
