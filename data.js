// 在這裡編輯旅行內容：新增或修改地點、心得即可。
// region: "domestic" 國內 / "overseas" 國外
// cats: city 城市探索 / healing 療癒身心 / food 美食體驗
const PLACES = {
  tainan: {
    name: "台南", region: "domestic", cats: ["food"], emoji: "🍜", color: ["#f6d365", "#fda085"],
    images: ["台南_美術館二館.jpg", "台南_日出雲海.jpg", "台南_又又美攝影商店.jpg", "台南_万茶川.jpg", "台南_悟島.jpg"],
    tagline: "慢慢吃，慢慢逛的古都",
    intro: "台南是台灣最早的城市，小吃、古蹟與巷弄咖啡交織成獨特的步調。",
    highlights: ["一間吃過一間的牛肉湯", "台南市美術館二館", "巷弄裡的小店、手搖茶與漢堡", "清晨的日出雲海"],
    story: "台南對我來說承載了好多好多回憶。小時候過年總會陪媽媽回舅舅家，但真正熟悉台南，卻是長大後跟朋友、甚至一個人去，才開始慢慢認識這座城市。就像有名的牛肉湯，每一間都有自己的味道；每次和不同的朋友、不同的組合、參加不同的活動，也都成了一顆顆金色的記憶球。大學時期、工作時、放假時、離職後、說走就走，台南收藏了我太多太美好的時光。"
  },
  taitung: {
    name: "台東", region: "domestic", cats: ["healing"], emoji: "🌄", color: ["#84fab0", "#8fd3f4"],
    images: ["台東.JPG", "台東海邊.JPG", "初鹿牧場.jpg"],
    tagline: "山海之間，放慢呼吸",
    intro: "縱谷稻浪、太平洋海岸與熱氣球，是最適合讓心靈放空的地方。",
    highlights: ["伯朗大道稻田騎車", "都蘭海岸看日出", "鹿野高台熱氣球"],
    story: "相較於台灣其他城市，被稱為後花園的台東，我好久才來一次，畢竟一趟路實在太遠了！但這次意義很不同：我自己開車，完成了人生第一次環島！這也是我第一次深入玩台東、認識台東，而且還帶上了我的大毛毛。希望未來能帶著他，一起解鎖更多城市。"
  },
  kinmen: {
    name: "金門", region: "domestic", cats: ["healing"], emoji: "🏮", color: ["#a1c4fd", "#c2e9fb"],
    images: ["金門.JPG", "金門.jpeg", "金門水頭.jpg", "金門山后.jpg"],
    tagline: "閩南古厝與戰地風景",
    intro: "保存完整的閩南聚落、碧海藍天與靜謐的鄉間小路，讓人心靜下來。",
    highlights: ["水頭、山后古厝群", "翟山坑道", "貢糖與高粱酒伴手禮"],
    story: "金門是我一直好想出發的地方，真的能出發時，反而有種不切實際的感覺。這座小島給了我太多，多到待了三週都還沒走完。雖然始終沒等到自然形成的藍眼淚，卻收穫了一群一起瘋狂追藍眼淚、一起爬山探險的夥伴。麵線、串串、燒烤、粥、羽毛球，每一樣都是回憶。總有一天我會再回去，再見了，金門！"
  },
  japan: {
    name: "日本", region: "overseas", cats: ["healing"], emoji: "♨️", color: ["#ffecd2", "#fcb69f"],
    images: ["富士山.JPG", "日本.JPG"],
    tagline: "溫泉、森林與四季",
    intro: "從箱根、由布院的溫泉鄉到京都的庭園，日本的療癒感來自細緻的日常。",
    highlights: ["溫泉旅館一泊二食", "京都寺院庭園靜坐", "鄉間鐵道小旅行"],
    story: "從北到南，我在日本解鎖了好多種旅行方式，這裡也是我開始獨旅的地方：從大阪一路到福岡，搭著沿途的區間車慢慢前進。還記得第一次獨旅的我很不熟練，拖著大行李箱，十足菜鳥，但沒有當時的我，就沒有現在的我。沒有任何事一開始就擅長，我接受自己是一路跌跌撞撞學過來的。對我來說，日本是一個裝滿旅行足跡，也收藏著我成長記憶的寶盒。"
  },
  korea: {
    name: "韓國（首爾）", region: "overseas", cats: ["city"], emoji: "🏙️", color: ["#fbc2eb", "#a6c1ee"],
    images: ["首爾漢江.JPG"],
    tagline: "傳統與潮流並存的首都",
    intro: "景福宮的古典、聖水洞的工業風咖啡、漢江夜風，首爾是充滿活力的城市。",
    highlights: ["景福宮與北村韓屋村", "聖水洞、延南洞咖啡廳", "漢江野餐與南山塔夜景"],
    story: "首爾好棒，我真的好喜歡，如果未來有機會，好想在這裡長住一段時間！永遠忘不了漢江邊的泡麵、夕陽和草坪，那種簡單又悠閒的幸福，我會好好收在心裡，讓那份溫暖持續蕩漾。下次再來，我想換上跑鞋，沿著河畔好好跑一段！"
  },
  italy: {
    name: "義大利", region: "overseas", cats: ["food"], emoji: "🍝", color: ["#ff9a9e", "#fad0c4"],
    images: ["羅馬競技場.jpg", "羅馬競技場02.jpg", "佛羅倫斯.jpg", "佛羅倫斯02.jpg", "比薩.jpg", "Venice.jpg", "Venice02.jpg"],
    tagline: "一口義式幸福",
    intro: "從羅馬的手工義大利麵到拿坡里的披薩、佛羅倫斯的牛排，處處是美味。",
    highlights: ["拿坡里窯烤披薩", "羅馬 Carbonara", "手工 Gelato 與 Espresso"],
    story: "義大利是一個莫名熟悉的國家，也是我短時間內頻繁造訪的國家之一。能在年輕的時候來到這裡看世界，真的好幸福！每一次再訪，都有新的風景與感動等著我。它說遠也不遠，其實只取決於你，是否願意勇敢邁出那一步。"
  },
  copenhagen: {
    name: "哥本哈根", region: "overseas", cats: [], emoji: "🚲", color: ["#cfd9df", "#e2ebf0"],
    images: ["哥本哈根.jpg", "哥本哈根.jpeg"],
    tagline: "單車與北歐設計之城",
    intro: "新港彩色屋、設計博物館與單車文化，哥本哈根舒適而友善。",
    highlights: ["新港 Nyhavn 彩色運河", "趣伏利公園", "丹麥 Hygge 咖啡時光"],
    story: "因為一本書、一個人，我一直好想親眼看看小美人魚。這是我離家最遠的一次，卻讓我更明白：未來的我或許還會四處漂泊，但最終會落腳在有我愛、也有愛我的人的地方。原來我沒有想像中那麼勇敢、那麼獨立，而這也是一份認識自己的收穫。原來真的要走過很遠、很難的路，才會知道自己最終想去哪裡。"
  },
  paris: {
    name: "巴黎", region: "overseas", cats: ["city"], emoji: "🗼", color: ["#f093fb", "#f5576c"],
    images: ["巴黎鐵塔.jpg", "巴黎街頭01.jpg"],
    tagline: "浪漫與藝術的經典之都",
    intro: "艾菲爾鐵塔、羅浮宮、蒙馬特，隨處都是明信片般的風景。",
    highlights: ["塞納河畔散步", "羅浮宮與奧賽美術館", "蒙馬特與聖心堂"],
    story: "又驚又喜的一趟！在巴黎見到了大學同學和青旅時期的小幫手，謝謝你們帶我用不同的方式解鎖這座城市。國慶日的煙火讓我畢生難忘，也謝謝那兩位陌生女孩在人潮中拉了我一把。謝謝這個世界總讓我遇見善良的人，我也會繼續把這份善意傳遞下去！"
  },
  lisbon: {
    name: "里斯本", region: "overseas", cats: ["food"], emoji: "🚋", color: ["#ffd89b", "#19547b"],
    images: ["里斯本.jpg", "里斯本 (2).jpg", "里斯本市區01.jpg", "里斯本市區02.jpg", "里斯本海邊.jpg", "世界盡頭.jpg"],
    tagline: "黃色電車與蛋塔的海港城市",
    intro: "七座山丘、磁磚牆面與法朵音樂，里斯本有溫暖的老靈魂。",
    highlights: ["貝倫蛋塔", "28 號黃色電車", "海鮮飯與鱈魚料理", "羅卡角：歐洲大陸最西端的「世界盡頭」"],
    story: "里斯本是一座文化融合得很徹底的城市，街角處處都能感受到不同文化交織的痕跡。謝謝我的朋友讓我在那裡借住，不然這座城市我雖然敢想，卻不太會是首選！也因為這份機緣，我才有機會站上歐洲大陸最西端的羅卡角，看見一望無際的大西洋。"
  },
  switzerland: {
    name: "瑞士", region: "overseas", cats: ["healing"], emoji: "🏔️", color: ["#a18cd1", "#fbc2eb"],
    images: ["Vevey.JPG", "洛桑.JPG", "徒步01.jpg", "徒步02.jpg", "徒步03.jpg", "徒步04.jpg"],
    tagline: "湖光山色與慢步調療癒之旅",
    intro: "瑞士的山景、湖景與乾淨小鎮，讓人自然放慢腳步，重新找回心裡的安定。",
    highlights: ["Vevey 湖畔散步", "洛桑湖畔看日內瓦湖蒸汽船", "阿爾卑斯徒步路線", "小鎮咖啡與日落風景"],
    story: "這趟真的大開眼界！原來湖水可以這麼清澈，原來世界上真的有這麼美、這麼祥和的地方，而我親身體會過了。湖邊的操場和沙灘排球場也讓我印象深刻，還難得因為排球被稱讚，好久沒有這種感覺了。這趟旅程充滿意外，也充滿感恩。"
  },
  croatia: {
    name: "克羅埃西亞（杜布羅夫尼克）", region: "overseas", cats: ["city"], emoji: "🏰", color: ["#f8b195", "#6c5b7b"],
    images: ["克羅埃西亞.JPG"],
    tagline: "亞得里亞海上的橘色古城",
    intro: "被古城牆環繞的杜布羅夫尼克，橘紅屋頂與湛藍海面相映，被譽為「亞得里亞海之珠」。",
    highlights: ["沿古城牆走一圈", "俯瞰橘色屋頂與舊港", "亞得里亞海邊的夕陽"],
    story: "杜布羅夫尼克粉色的天空，至今仍記憶猶新，那樣的組合大概一生只有一次，謝謝這場相遇！這段旅程帶給我太多美好，好到讓我不想再回到獨旅的日子，原來有人陪伴是這麼快樂的事。這趟旅行，讓我又從另一個層次認識了自己。"
  }
};

const CATEGORIES = {
  city:    { title: "城市探索", emoji: "🏙️", desc: "走進城市的街角與故事", places: ["paris", "korea", "croatia"] },
  healing: { title: "療癒身心", emoji: "🌿", desc: "把步調放慢，與自己相處", places: ["kinmen", "taitung", "japan", "switzerland"] },
  food:    { title: "美食體驗", emoji: "🍽️", desc: "用味蕾記錄旅行", places: ["tainan", "italy", "lisbon"] }
};

const REGIONS = {
  domestic: { title: "國內旅行", emoji: "🇹🇼", desc: "台灣的美好角落", places: ["tainan", "taitung", "kinmen"] },
  overseas: { title: "國外旅行", emoji: "✈️", desc: "跨出國境的風景", places: ["japan", "korea", "italy", "copenhagen", "paris", "lisbon", "switzerland", "croatia"] }
};

const HOME_CAROUSEL = [
  { place: "italy", image: "Venice.jpg", caption: "義大利威尼斯" },
  { place: "paris", image: "巴黎鐵塔.jpg", caption: "巴黎鐵塔" },
  { place: "lisbon", image: "里斯本海邊.jpg", caption: "里斯本海風" },
  { place: "kinmen", image: "金門水頭.jpg", caption: "金門聚落" },
  { place: "copenhagen", image: "哥本哈根.jpg", caption: "哥本哈根運河" }
];
