class TruthAndLiesGame {
    constructor() {
        this.players = [];
        this.previousPlayers = []; // Store previous game players
        this.totalSessions = 0;
        this.currentSession = 1;
        this.scores = {};
        this.currentLanguage = 'ko'; // Default to Korean
        
        // Translation data
        this.translations = {
            en: {
                'game-title': 'Truth & Lies Game',
                'language-label': 'Language:',
                'player-count-label': 'Number of Players:',
                'min-players-note': 'Minimum 3 players required',
                'session-count-label': 'Number of Sessions:',
                'start-game-btn': 'Start Game',
                'disclaimer-title': 'Game Disclaimer',
                'important-notice': 'Important Notice',
                'disclaimer-text': 'Lying is generally wrong, but for the duration of this game, we\'re making an exception—you are free to lie until the game ends.',
                'disclaimer-fun': 'Have fun and may the best deceiver win! 😈',
                'accept-disclaimer-btn': 'I Understand - Continue',
                'nickname-title': 'Enter Player Nicknames',
                'nickname-label': 'Player {0}, enter your nickname:',
                'nickname-placeholder': 'Enter nickname',
                'submit-btn': 'Submit',
                'players-joined': 'Players Joined:',
                'session': 'Session',
                'of': 'of',
                'scoreboard': 'Scoreboard',
                'select-question': 'Select a Question',
                'choose-question': 'Choose a question...',
                'custom-question-placeholder': 'Or create your own question',
                'add-question-btn': 'Add Question',
                'confirm-question-btn': 'Confirm Question',
                'answer-label': '{0}, enter your answer:',
                'answer-placeholder': 'Enter your answer',
                'answers-collected': 'Answers collected:',
                'discussion-phase': 'Discussion Phase',
                'question-label': 'Question:',
                'selected-answer-text': 'The selected answer for this round is:',
                'convince-others': 'Everyone must now convince others that this is their answer!',
                'truth-lie-reminder': 'Remember: Only one person is telling the truth, everyone else should lie convincingly.',
                'ready-vote-btn': 'Ready to Vote',
                'voting-time': 'Voting Time',
                'voting-label': '{0}, who do you think is telling the truth? Or who told the story most plausibly except you?',
                'choose-player': 'Choose a player...',
                'submit-vote-btn': 'Submit Vote',
                'votes-cast': 'Votes cast:',
                'session-results': 'Session Results',
                'next-session-btn': 'Next Session',
                'game-over': 'Game Over!',
                'final-scoreboard': 'Final Scoreboard',
                'new-game-btn': 'Start New Game',
                'same-members-label': 'Use the same members as previous game',
                'min-players-alert': 'You need at least 3 players to play this game!',
                'enter-nickname-alert': 'Please enter a nickname!',
                'nickname-taken-alert': 'This nickname is already taken!',
                'enter-question-alert': 'Please enter a question!',
                'question-exists-alert': 'This question already exists!',
                'enter-answer-alert': 'Please enter an answer!',
                'truth-result': '"{0}" was actually said by {1}',
                'correct-vote': '{0} correctly identified {1} as the truth-teller! (+1 point)',
                'truth-teller-vote': '{0} thought {1} told the most plausible story',
                'incorrect-vote': '{0} thought {1} was the truth-teller (incorrect)',
                'votes-received': '{0} received {1} vote{2} and gets +{3} point{4}!',
                'tie-winner': 'It\'s a tie! Congratulations to all winners! 🎉',
                'winner-announcement': '🏆 {0} wins with {1} points! 🏆',
                'all-answers-title': 'All Answers'
            },
            ko: {
                'game-title': '진실과 거짓말 게임',
                'language-label': '언어:',
                'player-count-label': '플레이어 수:',
                'min-players-note': '최소 3명의 플레이어가 필요합니다',
                'session-count-label': '세션 수:',
                'start-game-btn': '게임 시작',
                'disclaimer-title': '게임 면책 조항',
                'important-notice': '중요 공지',
                'disclaimer-text': '거짓말은 일반적으로 나쁘지만, 이 게임이 진행되는 동안에는 예외입니다—게임이 끝날 때까지 자유롭게 거짓말하셔도 됩니다.',
                'disclaimer-fun': '즐겁게 플레이하시고 최고의 속임수꾼이 승리하길! 😈',
                'accept-disclaimer-btn': '이해했습니다 - 계속',
                'nickname-title': '플레이어 닉네임 입력',
                'nickname-label': '플레이어 {0}, 닉네임을 입력하세요:',
                'nickname-placeholder': '닉네임 입력',
                'submit-btn': '제출',
                'players-joined': '참가한 플레이어:',
                'session': '세션',
                'of': '/',
                'scoreboard': '점수판',
                'select-question': '질문 선택',
                'choose-question': '질문을 선택하세요...',
                'custom-question-placeholder': '또는 직접 질문을 만드세요',
                'add-question-btn': '질문 추가',
                'confirm-question-btn': '질문 확정',
                'answer-label': '{0}, 답변을 입력하세요:',
                'answer-placeholder': '답변 입력',
                'answers-collected': '수집된 답변:',
                'discussion-phase': '토론 단계',
                'question-label': '질문:',
                'selected-answer-text': '이번 라운드의 선택된 답변은:',
                'convince-others': '모든 사람은 이제 이것이 자신의 답변이라고 다른 사람들을 설득해야 합니다!',
                'truth-lie-reminder': '기억하세요: 한 사람만 진실을 말하고, 나머지는 모두 설득력 있게 거짓말해야 합니다.',
                'ready-vote-btn': '투표 준비',
                'voting-time': '투표 시간',
                'voting-label': '{0}, 누가 진실을 말한다고 생각하나요? 또는 당신을 제외하고 누가 가장 그럴듯한 이야기를 했나요?',
                'choose-player': '플레이어를 선택하세요...',
                'submit-vote-btn': '투표 제출',
                'votes-cast': '투표 완료:',
                'session-results': '세션 결과',
                'next-session-btn': '다음 세션',
                'game-over': '게임 종료!',
                'final-scoreboard': '최종 점수판',
                'new-game-btn': '새 게임 시작',
                'same-members-label': '이전 게임과 동일한 멤버 사용',
                'min-players-alert': '이 게임을 하려면 최소 3명의 플레이어가 필요합니다!',
                'enter-nickname-alert': '닉네임을 입력해주세요!',
                'nickname-taken-alert': '이 닉네임은 이미 사용 중입니다!',
                'enter-question-alert': '질문을 입력해주세요!',
                'question-exists-alert': '이 질문은 이미 존재합니다!',
                'enter-answer-alert': '답변을 입력해주세요!',
                'truth-result': '"{0}"는 실제로 {1}이(가) 말한 것입니다',
                'correct-vote': '{0}이(가) {1}을(를) 진실을 말하는 사람으로 정확히 식별했습니다! (+1점)',
                'truth-teller-vote': '{0}이(가) {1}이(가) 가장 그럴듯한 이야기를 했다고 생각했습니다',
                'incorrect-vote': '{0}이(가) {1}이(가) 진실을 말한다고 생각했습니다 (틀림)',
                'votes-received': '{0}이(가) {1}표를 받아 +{2}점을 얻었습니다!',
                'tie-winner': '동점입니다! 모든 승자들을 축하합니다! 🎉',
                'winner-announcement': '🏆 {0}이(가) {1}점으로 승리했습니다! 🏆',
                'all-answers-title': '모든 답변'
            }
        };
        
        this.questions = {
            en: [
                // Easy (Stranger/First Meeting Level)
                "What's your favorite season and why?",
                "What's your favorite ice cream flavor?",
                "What's your favorite type of weather?",
                "What's your favorite smell?",
                "What's your favorite holiday and why?",
                "What's the weirdest food you've ever eaten?",
                "What's the best street food you've tried?",
                "If you could have any superpower, what would it be?",
                "If you were a cartoon character, who would you be?",
                "Which animal do you look like?",
                "If you could travel anywhere right now, where would you go?",
                "What's your favorite board game or card game?",
                "If you had to eat only one food for the rest of your life, what would it be?",
                "What's the most interesting fact you know?",
                "If you could have any animal as a pet (real or mythical), what would it be?",
                "What's your favorite childhood cartoon and why?",
                "If you could have dinner with any fictional character, who?",
                "What's your go-to dance move?",
                "What's your coffee or tea order?",
                "Are you a morning person or a night owl?",
                "What's your favorite pizza topping?",
                "Do you prefer the beach or the mountains?",
                "What's your favorite emoji?",
                "If you could only listen to one music genre forever, what would it be?",
                "What's your phone wallpaper right now?",
                
                // Medium-Easy (Casual Acquaintance Level)
                "What was your childhood dream job?",
                "What's your favorite comfort food?",
                "What's your favorite way to relax after a long day?",
                "What's your morning routine like?",
                "What's your favorite way to spend a rainy day or weekend?",
                "If you could master any musical instrument, which would it be?",
                "If you could learn any language instantly, which would it be?",
                "What's your favorite type of exercise or physical activity?",
                "What's your hidden talent or most useless talent you have?",
                "If you could instantly become an expert in something, what would it be?",
                "What's something you're really bad at but enjoy doing anyway?",
                "What's your favorite way to celebrate your birthday?",
                "If you could have any job for just one day, what would it be?",
                "What's the worst fashion trend you ever participated in?",
                "What's a song that always makes you happy?",
                "If you could time travel for a day, where and when?",
                "Do you have a lucky charm or object?",
                "What's your go-to karaoke song?",
                "What's the strangest dream job you ever considered?",
                "What app do you use most on your phone?",
                "What's your favorite way to waste time?",
                "If you could have a lifetime supply of one snack, what would it be?",
                "What's the last thing that made you smile today?",
                "Do you collect anything?",
                "What's your ideal temperature for a room?",
                
                // Medium (Friend Level)
                "What's the last thing that made you laugh really hard?",
                "What's the best meal you've ever had?",
                "What's the most beautiful or memorable place you've ever been?",
                "What's the best concert or live performance you've ever attended?",
                "What's the most adventurous or spontaneous thing you've ever done?",
                "What's the best gift you've ever received?",
                "What's your favorite childhood toy or memory?",
                "What's the weirdest compliment you've ever received?",
                "What's the most memorable costume you've ever worn?",
                "What's the most interesting job you've ever had or heard of?",
                "What's the best book you've read recently?",
                "What's the most interesting documentary you've watched?",
                "What's the most creative thing you've ever made?",
                "What's your favorite thing about where you live?",
                "What's the most interesting thing you've learned recently?",
                "What's a skill you wish you had learned as a child?",
                "What's the best compliment you've ever received?",
                "What's your favorite family recipe?",
                "If you could attend any event in history as an observer, what would it be?",
                "What's the most memorable meal someone cooked for you?",
                "What's your favorite way to make someone's day better?",
                "What tradition from another culture do you wish you could adopt?",
                "What's the best advice a stranger ever gave you?",
                
                // Medium-Hard (Close Friend Level)
                "What's your most embarrassing moment?",
                "What's your guilty pleasure TV show or movie?",
                "What's your worst habit?",
                "What would you do if you won the lottery?",
                "If you could be famous for something, what would it be?",
                "If you could switch lives with anyone for a day, who would it be?",
                "If you could have dinner with any three people (dead or alive), who would they be?",
                "What's the strangest dream you've ever had?",
                "If you could live in any time period, when would it be?",
                "If you were stranded on a desert island, what three items would you want?",
                "If you could rename yourself, what name would you choose?",
                "What's the most unusual thing in your bag or wallet right now?",
                "If you could eliminate one thing from your daily routine, what would it be?",
                "What's the best prank you've ever pulled or had pulled on you?",
                "If you could add one room to your house, what would it be?",
                "What's the strangest tradition your family has?",
                "If you could have a theme song play every time you enter a room, what would it be?",
                "If you could have any celebrity as your best friend, who would it be?",
                "What's the most memorable birthday you've had?",
                "What's a band or artist that changed your life?",
                "What's your proudest creative project?",
                "If you could relive one concert moment, what would it be?",
                "What's the best advice from a family member?",
                "What's a hobby you want to pick up again?",
                "What's something you believed as a child that turned out to be wrong?",
                "If you could master one form of art overnight, what would it be?",
                "What's the most impulsive purchase you've ever made?",
                "What's your favorite way to make new friends?",
                
                // Hard (Deep/Personal Level)
                "What's your biggest fear?",
                "What's your most prized possession and why?",
                "What's the best advice you've ever received?",
                "If you could have a conversation with your younger self, what would you say?",
                "What's your favorite thing about your best friend?",
                "If you could witness any historical event, what would it be?",
                "What's your favorite type of music to listen to when you're happy? When you're sad?",
                "If you could have any view from your window, what would it be?",
                "If you could instantly clean up any one thing in your life, what would it be?",
                "What's the best piece of advice you'd give to someone starting out in life?",
                "If you could change one thing about the world, what would it be?",
                "What's your favorite way to express yourself?",
                "What's the most memorable trip you've taken?",
                "What's your favorite way to treat yourself?",
                "What's the most interesting person you've ever met?",
                "What's a risk that paid off for you?",
                "If you could invent a family tradition, what would it be?",
                "What's your idea of a perfect rainy evening?",
                "Who's influenced your music taste the most?",
                "What small change would improve your daily life?",
                "What's a belief you held strongly but changed your mind about?",
                "What does success mean to you personally?",
                "What's the hardest decision you've ever had to make?",
                "What's something you're grateful for that most people take for granted?",
                "If you could solve one problem in your community, what would it be?",
                
                // Very Hard (Family/Deep Personal Level)
                "If you could create a perfect day, what would it include?",
                "What's your favorite thing about yourself?",
                "What's the most valuable lesson you've learned in life?",
                "If you could give everyone in the world one piece of advice, what would it be?",
                "What makes you feel most alive?",
                "What's your favorite thing to do when you can't sleep?",
                "If you could have a never-ending supply of one thing, what would it be?",
                "If you could be any age for a week, what age would you choose and why?",
                "If you could have any fictional technology become real, what would it be?",
                "If you could have a personal robot, what would you want it to do?",
                "If you could have any superpower but only for one hour, what would you choose?",
                "If you could create a new holiday, what would it celebrate?",
                "What song lyrics mean the most to you?",
                "What's a lesson from your toughest challenge?",
                "If you could compose your life's soundtrack, what genres would it include?",
                "What nature spot feels most like home to you?",
                "What's one dream you're still chasing?",
                "What do you want your legacy to be?",
                "What moment in your life do you wish you could relive?",
                "If you could write a letter to your future self, what would you say?",
                "What's the most important relationship in your life and why?",
                "What part of your personality are you still discovering?",
                "What does 'home' mean to you?",
                "If you could guarantee one thing for your future, what would it be?",
                "What truth about yourself took you the longest to accept?"
            ],
            ko: [
                // Easy (Stranger/First Meeting Level)
                "가장 좋아하는 계절은 무엇이고 그 이유는 무엇인가요?",
                "가장 좋아하는 아이스크림 맛은 무엇인가요?",
                "가장 좋아하는 날씨는 무엇인가요?",
                "가장 좋아하는 냄새는 무엇인가요?",
                "가장 좋아하는 휴일은 무엇이고 그 이유는 무엇인가요?",
                "지금까지 먹어본 가장 이상한 음식은 무엇인가요?",
                "먹어본 최고의 길거리 음식은 무엇인가요?",
                "어떤 초능력이든 가질 수 있다면 무엇을 선택하겠나요?",
                "만화 캐릭터가 된다면 누가 되고 싶나요?",
                "당신은 어떤 동물을 닮았나요?",
                "지금 당장 어디든 여행할 수 있다면 어디로 가겠나요?",
                "가장 좋아하는 보드게임이나 카드게임은 무엇인가요?",
                "평생 한 가지 음식만 먹어야 한다면 무엇을 선택하겠나요?",
                "알고 있는 가장 흥미로운 사실은 무엇인가요?",
                "어떤 동물이든 (실제든 신화적이든) 애완동물로 키울 수 있다면 무엇을 선택하겠나요?",
                "가장 좋아하는 어린 시절 만화는 무엇이고 그 이유는 무엇인가요?",
                "어떤 가상의 캐릭터와 저녁을 먹을 수 있다면 누구를 선택하겠나요?",
                "당신의 단골 댄스 동작은 무엇인가요?",
                "커피나 차를 주문할 때 무엇을 시키나요?",
                "아침형 인간인가요, 밤형 인간인가요?",
                "가장 좋아하는 피자 토핑은 무엇인가요?",
                "바다와 산 중 어느 것을 선호하나요?",
                "가장 좋아하는 이모지는 무엇인가요?",
                "평생 한 가지 음악 장르만 들을 수 있다면 무엇을 선택하겠나요?",
                "지금 휴대폰 배경화면은 무엇인가요?",
                
                // Medium-Easy (Casual Acquaintance Level)
                "어린 시절 꿈꿨던 직업은 무엇인가요?",
                "가장 좋아하는 위안 음식은 무엇인가요?",
                "긴 하루 후 휴식을 취하는 가장 좋아하는 방법은 무엇인가요?",
                "아침 루틴은 어떤가요?",
                "비 오는 날이나 주말을 보내는 가장 좋아하는 방법은 무엇인가요?",
                "어떤 악기든 마스터할 수 있다면 무엇을 선택하겠나요?",
                "어떤 언어든 즉시 배울 수 있다면 무엇을 선택하겠나요?",
                "가장 좋아하는 운동이나 신체 활동은 무엇인가요?",
                "숨겨진 재능이나 가장 쓸모없는 재능은 무엇인가요?",
                "무언가의 전문가가 즉시 될 수 있다면 무엇을 선택하겠나요?",
                "정말 못하지만 즐겁게 하는 일이 있다면 무엇인가요?",
                "생일을 축하하는 가장 좋아하는 방법은 무엇인가요?",
                "하루 동안만 어떤 직업이든 가질 수 있다면 무엇을 선택하겠나요?",
                "참여했던 가장 최악의 패션 트렌드는 무엇인가요?",
                "항상 기분을 좋게 만드는 노래는 무엇인가요?",
                "하루 동안 시간 여행을 할 수 있다면 언제 어디로 가겠나요?",
                "행운의 부적이나 물건이 있나요?",
                "노래방에서 부르는 단골 곡은 무엇인가요?",
                "생각해본 가장 이상한 꿈의 직업은 무엇인가요?",
                "휴대폰에서 가장 많이 사용하는 앱은 무엇인가요?",
                "시간을 낭비하는 가장 좋아하는 방법은 무엇인가요?",
                "한 가지 간식을 평생 공급받을 수 있다면 무엇을 선택하겠나요?",
                "오늘 당신을 미소 짓게 만든 마지막 일은 무엇인가요?",
                "수집하는 것이 있나요?",
                "방의 이상적인 온도는 몇 도인가요?",
                
                // Medium (Friend Level)
                "최근에 정말 크게 웃게 만든 것은 무엇인가요?",
                "지금까지 먹어본 최고의 식사는 무엇인가요?",
                "지금까지 가본 가장 아름답거나 기억에 남는 곳은 어디인가요?",
                "지금까지 본 최고의 콘서트나 라이브 공연은 무엇인가요?",
                "지금까지 한 가장 모험적이거나 즉흥적인 일은 무엇인가요?",
                "받은 최고의 선물은 무엇인가요?",
                "가장 좋아했던 어린 시절 장난감이나 추억은 무엇인가요?",
                "받은 가장 이상한 칭찬은 무엇인가요?",
                "입었던 가장 기억에 남는 의상은 무엇인가요?",
                "가져본 또는 들어본 가장 흥미로운 직업은 무엇인가요?",
                "최근에 읽은 최고의 책은 무엇인가요?",
                "본 가장 흥미로운 다큐멘터리는 무엇인가요?",
                "만든 가장 창의적인 것은 무엇인가요?",
                "살고 있는 곳에서 가장 좋아하는 것은 무엇인가요?",
                "최근에 배운 가장 흥미로운 것은 무엇인가요?",
                "어린 시절에 배웠으면 좋았을 기술은 무엇인가요?",
                "받은 최고의 칭찬은 무엇인가요?",
                "가장 좋아하는 가족 요리법은 무엇인가요?",
                "역사상 어떤 사건이든 관찰자로 참석할 수 있다면 무엇을 선택하겠나요?",
                "누군가가 해준 가장 기억에 남는 식사는 무엇인가요?",
                "누군가의 하루를 더 좋게 만드는 가장 좋아하는 방법은 무엇인가요?",
                "다른 문화의 어떤 전통을 받아들이고 싶나요?",
                "낯선 사람에게서 받은 최고의 조언은 무엇인가요?",
                
                // Medium-Hard (Close Friend Level)
                "가장 부끄러웠던 순간은 언제인가요?",
                "죄책감을 느끼면서도 보는 TV 프로그램이나 영화는 무엇인가요?",
                "가장 나쁜 습관은 무엇인가요?",
                "복권에 당첨된다면 무엇을 하겠나요?",
                "무언가로 유명해질 수 있다면 무엇으로 유명해지고 싶나요?",
                "하루 동안 누구와든 인생을 바꿀 수 있다면 누구를 선택하겠나요?",
                "세 명의 사람(죽은 사람이든 살아있는 사람이든)과 저녁을 먹을 수 있다면 누구를 선택하겠나요?",
                "지금까지 꾼 가장 이상한 꿈은 무엇인가요?",
                "어떤 시대에든 살 수 있다면 언제를 선택하겠나요?",
                "무인도에 갇힌다면 어떤 세 가지 물건을 원하겠나요?",
                "자신의 이름을 바꿀 수 있다면 어떤 이름을 선택하겠나요?",
                "가방이나 지갑에 있는 가장 특이한 것은 무엇인가요?",
                "일상 루틴에서 한 가지를 없앨 수 있다면 무엇을 선택하겠나요?",
                "한 최고의 장난 또는 당한 최고의 장난은 무엇인가요?",
                "집에 방 하나를 추가할 수 있다면 무엇을 만들겠나요?",
                "가족의 가장 이상한 전통은 무엇인가요?",
                "방에 들어갈 때마다 재생될 테마송이 있다면 무엇을 선택하겠나요?",
                "어떤 유명인이든 가장 친한 친구로 둘 수 있다면 누구를 선택하겠나요?",
                "가장 기억에 남는 생일은 언제인가요?",
                "당신의 인생을 바꾼 밴드나 아티스트는 누구인가요?",
                "가장 자랑스러운 창작 프로젝트는 무엇인가요?",
                "다시 경험하고 싶은 콘서트 순간이 있다면 무엇인가요?",
                "가족으로부터 받은 최고의 조언은 무엇인가요?",
                "다시 시작하고 싶은 취미가 있나요?",
                "어린 시절에 믿었지만 틀렸다고 밝혀진 것이 있나요?",
                "하룻밤 사이에 어떤 예술 형태든 마스터할 수 있다면 무엇을 선택하겠나요?",
                "가장 충동적으로 한 구매는 무엇인가요?",
                "새로운 친구를 사귀는 가장 좋아하는 방법은 무엇인가요?",
                
                // Hard (Deep/Personal Level)
                "가장 큰 두려움은 무엇인가요?",
                "가장 소중한 소유물은 무엇이고 그 이유는 무엇인가요?",
                "받은 최고의 조언은 무엇인가요?",
                "어린 시절의 자신과 대화할 수 있다면 무엇을 말하겠나요?",
                "가장 친한 친구에 대해 가장 좋아하는 것은 무엇인가요?",
                "어떤 역사적 사건이든 목격할 수 있다면 무엇을 선택하겠나요?",
                "행복할 때 듣는 가장 좋아하는 음악은? 슬플 때는?",
                "창문에서 어떤 풍경이든 볼 수 있다면 무엇을 선택하겠나요?",
                "인생에서 한 가지를 즉시 정리할 수 있다면 무엇을 선택하겠나요?",
                "인생을 시작하는 누군가에게 줄 최고의 조언은 무엇인가요?",
                "세상에서 한 가지를 바꿀 수 있다면 무엇을 바꾸겠나요?",
                "자신을 표현하는 가장 좋아하는 방법은 무엇인가요?",
                "가장 기억에 남는 여행은 무엇인가요?",
                "자신을 대접하는 가장 좋아하는 방법은 무엇인가요?",
                "만난 가장 흥미로운 사람은 누구인가요?",
                "성과를 거둔 위험한 도전이 있다면 무엇인가요?",
                "가족 전통을 만들 수 있다면 무엇을 만들겠나요?",
                "완벽한 비 오는 저녁에 대한 당신의 생각은 무엇인가요?",
                "당신의 음악 취향에 가장 큰 영향을 준 사람은 누구인가요?",
                "일상생활을 개선할 작은 변화는 무엇인가요?",
                "강하게 믿었지만 마음을 바꾼 신념이 있나요?",
                "개인적으로 성공이란 무엇을 의미하나요?",
                "지금까지 내려야 했던 가장 어려운 결정은 무엇인가요?",
                "대부분의 사람들이 당연하게 여기지만 당신이 감사하게 생각하는 것은 무엇인가요?",
                "지역사회의 한 가지 문제를 해결할 수 있다면 무엇을 선택하겠나요?",
                
                // Very Hard (Family/Deep Personal Level)
                "완벽한 하루를 만들 수 있다면 무엇을 포함하겠나요?",
                "자신에 대해 가장 좋아하는 것은 무엇인가요?",
                "인생에서 배운 가장 소중한 교훈은 무엇인가요?",
                "세상 모든 사람에게 한 가지 조언을 줄 수 있다면 무엇을 말하겠나요?",
                "가장 살아있다고 느끼게 하는 것은 무엇인가요?",
                "잠이 오지 않을 때 하는 가장 좋아하는 일은 무엇인가요?",
                "한 가지의 무한 공급을 가질 수 있다면 무엇을 선택하겠나요?",
                "일주일 동안 어떤 나이든 될 수 있다면 몇 살을 선택하고 그 이유는 무엇인가요?",
                "어떤 가상의 기술이든 현실이 될 수 있다면 무엇을 선택하겠나요?",
                "개인 로봇을 가질 수 있다면 무엇을 하게 하고 싶나요?",
                "한 시간 동안만 어떤 초능력이든 가질 수 있다면 무엇을 선택하겠나요?",
                "새로운 휴일을 만들 수 있다면 무엇을 기념하겠나요?",
                "가장 의미 있는 노래 가사는 무엇인가요?",
                "가장 힘든 도전에서 배운 교훈은 무엇인가요?",
                "인생의 사운드트랙을 작곡할 수 있다면 어떤 장르들을 포함하겠나요?",
                "가장 집 같은 느낌을 주는 자연 장소는 어디인가요?",
                "아직도 쫓고 있는 꿈이 있다면 무엇인가요?",
                "어떤 유산을 남기고 싶나요?",
                "인생에서 다시 경험하고 싶은 순간이 있다면 언제인가요?",
                "미래의 자신에게 편지를 쓸 수 있다면 무엇을 말하겠나요?",
                "인생에서 가장 중요한 관계는 무엇이고 그 이유는 무엇인가요?",
                "아직도 발견하고 있는 성격의 부분이 있다면 무엇인가요?",
                "당신에게 '집'이란 무엇을 의미하나요?",
                "미래에 한 가지를 보장할 수 있다면 무엇을 선택하겠나요?",
                "자신에 대해 받아들이는 데 가장 오래 걸린 진실은 무엇인가요?"
            ]
        };
        
        this.usedQuestions = [];
        this.currentQuestion = "";
        this.answers = [];
        this.selectedAnswer = "";
        this.truthTeller = "";
        this.currentAnswerIndex = 0;
        this.currentVoterIndex = 0;
        this.votes = {};
        
        this.initializeEventListeners();
        this.updateLanguage(); // Initialize with Korean
    }

    initializeEventListeners() {
        // Language selector
        document.getElementById('language-select').addEventListener('change', (e) => {
            this.currentLanguage = e.target.value;
            this.updateLanguage();
        });
        
        // Setup screen
        document.getElementById('start-game').addEventListener('click', () => this.startGame());
        
        // Same members checkbox
        document.getElementById('same-members-checkbox').addEventListener('change', (e) => {
            if (e.target.checked && this.previousPlayers.length > 0) {
                // Auto-fill player count with previous game's count
                document.getElementById('player-count').value = this.previousPlayers.length;
            }
        });
        
        // Disclaimer screen
        document.getElementById('accept-disclaimer').addEventListener('click', () => this.showNicknameScreen());
        
        // Nickname screen
        document.getElementById('submit-nickname').addEventListener('click', () => this.submitNickname());
        document.getElementById('nickname-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitNickname();
        });
        
        // Game screen
        document.getElementById('add-question').addEventListener('click', () => this.addCustomQuestion());
        document.getElementById('confirm-question').addEventListener('click', () => this.confirmQuestion());
        document.getElementById('submit-answer').addEventListener('click', () => this.submitAnswer());
        document.getElementById('answer-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitAnswer();
        });
        document.getElementById('start-voting').addEventListener('click', () => this.startVoting());
        document.getElementById('submit-vote').addEventListener('click', () => this.submitVote());
        document.getElementById('next-session').addEventListener('click', () => this.nextSession());
        
        // Question dropdown change
        document.getElementById('question-dropdown').addEventListener('change', (e) => {
            document.getElementById('confirm-question').disabled = !e.target.value;
        });
        
        // Voting dropdown change
        document.getElementById('voting-dropdown').addEventListener('change', (e) => {
            document.getElementById('submit-vote').disabled = !e.target.value;
        });
        
        // Final screen
        document.getElementById('new-game').addEventListener('click', () => this.resetGame());
    }

    translate(key, ...args) {
        let text = this.translations[this.currentLanguage][key] || key;
        args.forEach((arg, index) => {
            text = text.replace(`{${index}}`, arg);
        });
        return text;
    }

    updateLanguage() {
        // Update all elements with data-translate attribute
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            element.textContent = this.translate(key);
        });
        
        // Update placeholders
        document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
            const key = element.getAttribute('data-translate-placeholder');
            element.placeholder = this.translate(key);
        });
        
        // Update question dropdown if it exists
        this.populateQuestionDropdown();
    }

    startGame() {
        const playerCount = parseInt(document.getElementById('player-count').value);
        const sessionCount = parseInt(document.getElementById('session-count').value);
        const useSameMembers = document.getElementById('same-members-checkbox').checked;
        
        if (playerCount < 3) {
            alert(this.translate('min-players-alert'));
            return;
        }
        
        this.totalSessions = sessionCount;
        document.getElementById('total-sessions').textContent = sessionCount;
        
        // If using same members, skip nickname screen and go directly to game
        if (useSameMembers && this.previousPlayers.length > 0) {
            this.players = [...this.previousPlayers];
            this.scores = {};
            this.players.forEach(player => {
                this.scores[player] = 0;
            });
            this.startFirstSession();
        } else {
            this.showScreen('disclaimer-screen');
        }
    }

    showNicknameScreen() {
        this.showScreen('nickname-screen');
        // Set the initial nickname label for player 1
        document.getElementById('nickname-label').textContent = 
            this.translate('nickname-label', 1);
        document.getElementById('nickname-input').focus();
    }

    submitNickname() {
        const nicknameInput = document.getElementById('nickname-input');
        const nickname = nicknameInput.value.trim();
        
        if (!nickname) {
            alert(this.translate('enter-nickname-alert'));
            return;
        }
        
        if (this.players.includes(nickname)) {
            alert(this.translate('nickname-taken-alert'));
            return;
        }
        
        this.players.push(nickname);
        this.scores[nickname] = 0;
        
        // Update players list
        const playersList = document.getElementById('players-ul');
        const li = document.createElement('li');
        li.textContent = nickname;
        playersList.appendChild(li);
        
        nicknameInput.value = '';
        
        const targetPlayerCount = parseInt(document.getElementById('player-count').value);
        
        if (this.players.length < targetPlayerCount) {
            document.getElementById('nickname-label').textContent = 
                this.translate('nickname-label', this.players.length + 1);
            nicknameInput.focus();
        } else {
            this.startFirstSession();
        }
    }

    startFirstSession() {
        this.showScreen('game-screen');
        
        // Reset all phases to hidden first
        document.querySelectorAll('.game-phase').forEach(phase => {
            phase.classList.add('hidden');
        });
        
        // Show only the question selection phase
        this.showPhase('question-selection');
        
        this.updateScoreboard();
        this.populateQuestionDropdown();
        document.getElementById('total-players').textContent = this.players.length;
        
        // Update session display
        document.getElementById('current-session').textContent = this.currentSession;
    }

    populateQuestionDropdown() {
        const dropdown = document.getElementById('question-dropdown');
        if (!dropdown) return;
        
        dropdown.innerHTML = `<option value="">${this.translate('choose-question')}</option>`;
        
        const currentQuestions = this.questions[this.currentLanguage] || [];
        currentQuestions.forEach((question) => {
            if (!this.usedQuestions.includes(question)) {
                const option = document.createElement('option');
                option.value = question;
                option.textContent = question;
                dropdown.appendChild(option);
            }
        });
    }

    addCustomQuestion() {
        const input = document.getElementById('custom-question-input');
        const question = input.value.trim();
        
        if (!question) {
            alert(this.translate('enter-question-alert'));
            return;
        }
        
        const currentQuestions = this.questions[this.currentLanguage] || [];
        if (currentQuestions.includes(question)) {
            alert(this.translate('question-exists-alert'));
            return;
        }
        
        this.questions[this.currentLanguage].push(question);
        input.value = '';
        this.populateQuestionDropdown();
        
        // Select the newly added question
        const dropdown = document.getElementById('question-dropdown');
        dropdown.value = question;
        document.getElementById('confirm-question').disabled = false;
    }

    confirmQuestion() {
        const selectedQuestion = document.getElementById('question-dropdown').value;
        this.currentQuestion = selectedQuestion;
        this.usedQuestions.push(selectedQuestion);
        
        document.getElementById('current-question-display').textContent = selectedQuestion;
        
        this.hidePhase('question-selection');
        this.showPhase('answer-collection');
        
        this.currentAnswerIndex = 0;
        this.answers = [];
        this.updateAnswerLabel();
    }

    updateAnswerLabel() {
        const label = document.getElementById('answer-label');
        label.textContent = this.translate('answer-label', this.players[this.currentAnswerIndex]);
        document.getElementById('answer-input').focus();
    }

    submitAnswer() {
        const answerInput = document.getElementById('answer-input');
        const answer = answerInput.value.trim();
        
        if (!answer) {
            alert(this.translate('enter-answer-alert'));
            return;
        }
        
        this.answers.push({
            player: this.players[this.currentAnswerIndex],
            answer: answer
        });
        
        answerInput.value = '';
        this.currentAnswerIndex++;
        
        document.getElementById('answers-count').textContent = this.currentAnswerIndex;
        
        if (this.currentAnswerIndex < this.players.length) {
            this.updateAnswerLabel();
        } else {
            this.startDiscussionPhase();
        }
    }

    startDiscussionPhase() {
        // Randomly select one answer
        const randomIndex = Math.floor(Math.random() * this.answers.length);
        this.selectedAnswer = this.answers[randomIndex].answer;
        this.truthTeller = this.answers[randomIndex].player;
        
        document.getElementById('question-reminder').textContent = this.currentQuestion;
        document.getElementById('displayed-answer').textContent = this.selectedAnswer;
        
        this.hidePhase('answer-collection');
        this.showPhase('discussion-phase');
    }

    startVoting() {
        this.hidePhase('discussion-phase');
        this.showPhase('voting-phase');
        
        this.currentVoterIndex = 0;
        this.votes = {};
        this.updateVotingInterface();
    }

    updateVotingInterface() {
        const currentVoter = this.players[this.currentVoterIndex];
        document.getElementById('voting-label').textContent = 
            this.translate('voting-label', currentVoter);
        
        // Populate dropdown with other players
        const dropdown = document.getElementById('voting-dropdown');
        dropdown.innerHTML = `<option value="">${this.translate('choose-player')}</option>`;
        
        this.players.forEach(player => {
            if (player !== currentVoter) {
                const option = document.createElement('option');
                option.value = player;
                option.textContent = player;
                dropdown.appendChild(option);
            }
        });
        
        document.getElementById('submit-vote').disabled = true;
    }

    submitVote() {
        const selectedPlayer = document.getElementById('voting-dropdown').value;
        const currentVoter = this.players[this.currentVoterIndex];
        
        this.votes[currentVoter] = selectedPlayer;
        this.currentVoterIndex++;
        
        document.getElementById('votes-count').textContent = this.currentVoterIndex;
        
        if (this.currentVoterIndex < this.players.length) {
            this.updateVotingInterface();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.hidePhase('voting-phase');
        this.showPhase('results-phase');
        
        const resultsDiv = document.getElementById('session-results');
        resultsDiv.innerHTML = '';
        
        // Show the truth
        const truthDiv = document.createElement('div');
        truthDiv.className = 'result-item truth-teller';
        truthDiv.innerHTML = `<strong>${this.translate('question-label')}</strong> ${this.translate('truth-result', this.selectedAnswer, this.truthTeller)}`;
        resultsDiv.appendChild(truthDiv);
        
        // Process votes and award points
        Object.entries(this.votes).forEach(([voter, votedFor]) => {
            const voteDiv = document.createElement('div');
            const isCorrect = votedFor === this.truthTeller;
            const voterIsTruthTeller = voter === this.truthTeller;
            voteDiv.className = `result-item ${isCorrect ? 'correct-vote' : 'incorrect-vote'}`;
            
            if (isCorrect) {
                this.scores[voter] += 1; // Correct guess gets a point
                voteDiv.innerHTML = `<strong>${this.translate('correct-vote', voter, votedFor)}</strong>`;
            } else {
                if (voterIsTruthTeller) {
                    voteDiv.className = 'result-item truth-teller-vote';
                    voteDiv.innerHTML = `<strong>${this.translate('truth-teller-vote', voter, votedFor)}</strong>`;
                } else {
                    voteDiv.innerHTML = `<strong>${this.translate('incorrect-vote', voter, votedFor)}</strong>`;
                }
            }
            
            resultsDiv.appendChild(voteDiv);
        });
        
        // Award point to every player who received at least one vote (excluding truth-teller's vote)
        const voteCounts = {};
        Object.entries(this.votes).forEach(([voter, votedFor]) => {
            // Only count votes from non-truth-tellers for points
            if (voter !== this.truthTeller) {
                voteCounts[votedFor] = (voteCounts[votedFor] || 0) + 1;
            }
        });
        
        // Give points equal to the number of votes received
        Object.entries(voteCounts).forEach(([player, voteCount]) => {
            this.scores[player] += voteCount;
            const voteDiv = document.createElement('div');
            voteDiv.className = 'result-item';
            
            let message;
            if (this.currentLanguage === 'ko') {
                message = this.translate('votes-received', player, voteCount, voteCount);
            } else {
                message = this.translate('votes-received', player, voteCount, voteCount > 1 ? 's' : '', voteCount, voteCount > 1 ? 's' : '');
            }
            
            voteDiv.innerHTML = `<strong>${message}</strong>`;
            resultsDiv.appendChild(voteDiv);
        });
        
        // Show all answers section
        const allAnswersDiv = document.createElement('div');
        allAnswersDiv.className = 'all-answers-section';
        allAnswersDiv.innerHTML = `<h4>${this.translate('all-answers-title')}</h4>`;
        
        this.answers.forEach(answerObj => {
            const answerDiv = document.createElement('div');
            answerDiv.className = `answer-item ${answerObj.player === this.truthTeller ? 'truth-answer' : 'lie-answer'}`;
            answerDiv.innerHTML = `<strong>${answerObj.player}:</strong> "${answerObj.answer}"`;
            allAnswersDiv.appendChild(answerDiv);
        });
        
        resultsDiv.appendChild(allAnswersDiv);
        
        this.updateScoreboard();
    }

    nextSession() {
        this.currentSession++;
        
        if (this.currentSession > this.totalSessions) {
            this.showFinalResults();
            return;
        }
        
        document.getElementById('current-session').textContent = this.currentSession;
        
        // Reset for next session
        this.hidePhase('results-phase');
        this.showPhase('question-selection');
        this.populateQuestionDropdown();
        
        // Reset form states
        document.getElementById('question-dropdown').value = '';
        document.getElementById('confirm-question').disabled = true;
    }

    showFinalResults() {
        this.showScreen('final-screen');
        
        // Sort players by score
        const sortedPlayers = Object.entries(this.scores)
            .sort(([,a], [,b]) => b - a);
        
        const finalScoresDiv = document.getElementById('final-scores');
        finalScoresDiv.innerHTML = '';
        
        sortedPlayers.forEach(([player, score], index) => {
            const scoreDiv = document.createElement('div');
            scoreDiv.className = 'score-item';
            scoreDiv.innerHTML = `
                <span>${index + 1}. ${player}</span>
                <span>${score} ${this.currentLanguage === 'ko' ? '점' : 'points'}</span>
            `;
            finalScoresDiv.appendChild(scoreDiv);
        });
        
        // Announce winner
        const winner = sortedPlayers[0];
        const winnerDiv = document.getElementById('winner-announcement');
        
        if (sortedPlayers.length > 1 && sortedPlayers[0][1] === sortedPlayers[1][1]) {
            winnerDiv.textContent = this.translate('tie-winner');
        } else {
            winnerDiv.textContent = this.translate('winner-announcement', winner[0], winner[1]);
        }
    }

    updateScoreboard() {
        const scoresDiv = document.getElementById('scores');
        scoresDiv.innerHTML = '';
        
        // Sort by score for display
        const sortedScores = Object.entries(this.scores)
            .sort(([,a], [,b]) => b - a);
        
        sortedScores.forEach(([player, score]) => {
            const scoreDiv = document.createElement('div');
            scoreDiv.className = 'score-item';
            scoreDiv.innerHTML = `
                <span>${player}</span>
                <span>${score}</span>
            `;
            scoresDiv.appendChild(scoreDiv);
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    showPhase(phaseId) {
        document.getElementById(phaseId).classList.remove('hidden');
    }

    hidePhase(phaseId) {
        document.getElementById(phaseId).classList.add('hidden');
    }

    resetGame() {
        // Store previous players for potential reuse
        const previousPlayers = [...this.players];
        
        this.players = [];
        this.totalSessions = 0;
        this.currentSession = 1; // Start at 1, not 0
        this.scores = {};
        this.usedQuestions = [];
        this.currentQuestion = "";
        this.answers = [];
        this.selectedAnswer = "";
        this.truthTeller = "";
        this.currentAnswerIndex = 0;
        this.currentVoterIndex = 0;
        this.votes = {};
        
        // Reset UI
        document.getElementById('players-ul').innerHTML = '';
        document.getElementById('player-count').value = 3;
        document.getElementById('session-count').value = 5;
        document.getElementById('current-session').textContent = '1';
        document.getElementById('total-sessions').textContent = '5';
        document.getElementById('same-members-checkbox').checked = false;
        
        // Reset all game phases to hidden state
        document.querySelectorAll('.game-phase').forEach(phase => {
            phase.classList.add('hidden');
        });
        
        // Reset form states
        document.getElementById('question-dropdown').value = '';
        document.getElementById('confirm-question').disabled = true;
        document.getElementById('custom-question-input').value = '';
        document.getElementById('answer-input').value = '';
        document.getElementById('voting-dropdown').value = '';
        document.getElementById('submit-vote').disabled = true;
        
        // Store previous players for the checkbox feature
        this.previousPlayers = previousPlayers;
        
        // Show/hide the same members checkbox based on whether we have previous players
        const sameMembersGroup = document.getElementById('same-members-group');
        if (this.previousPlayers.length > 0) {
            sameMembersGroup.style.display = 'block';
        } else {
            sameMembersGroup.style.display = 'none';
        }
        
        this.showScreen('setup-screen');
        this.updateLanguage(); // Refresh translations
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TruthAndLiesGame();
});