// Dates describe only what the club's bilingual event notes establish.
// Separate archive captions keep editorial images distinct from event facts.
type Story = {
  title: string;
  meta: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
  alt: string;
  caption?: string;
  detailAlt?: string;
};

type EventPhoto = {
  src: string;
  width: number;
  height: number;
  alt: { en: string; vi: string };
  caption?: { en: string; vi: string };
  objectPosition?: string;
};

export type ClubEvent = {
  slug: string;
  art: string;
  detailArt?: string;
  date?: string;
  cover?: EventPhoto;
  photos?: EventPhoto[];
  en: Story;
  vi: Story;
};

export const events: ClubEvent[] = [
{
    art: "friendsgiving",
    slug: "friendsgiving-2026",
    detailArt: "potluck",
    date: "2026-11-25",
    cover: { src: "/event-friendsgiving-2026-group.jpg", width: 1200, height: 900, alt: { en: "Friendsgiving members pose beside the shared meal", vi: "Các thành viên Friendsgiving chụp ảnh bên bữa ăn chung" }, caption: { en: "Friendsgiving members gathered around the meal", vi: "Các thành viên quây quần bên bữa ăn Friendsgiving" } },
    photos: [
      {
        src: "/event-friendsgiving-2026-gathering.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Guests gather and chat before the Friendsgiving meal",
          vi: "Các bạn tụ họp và trò chuyện trước bữa tiệc Friendsgiving",
        },
        caption: { en: "Friends catch up before sharing a meal", vi: "Các bạn trò chuyện trước khi cùng dùng bữa" },
      },
      {
        src: "/event-friendsgiving-2026-potluck-table.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Shared dishes and plates set out for the Friendsgiving potluck",
          vi: "Các món ăn góp chung và đĩa được bày sẵn cho bữa tiệc Friendsgiving",
        },
        caption: { en: "Dishes members brought to share", vi: "Những món ăn các thành viên mang đến góp chung" },
      },
    ],
    en: {
      title: "VISA Friendsgiving 2026",
      meta: "November 25, 2026 · 6–9 PM",
      summary:
        "Members brought dishes to share, and a shared Thanksgiving meal made it easier to meet someone new.",
      paragraphs: [
        "For students spending Thanksgiving far from home, Friendsgiving offered a place to sit down with people outside class. Members brought dishes to share, and the meal gave new and returning friends an easy way to start talking.",
        "The gathering continued with games and prizes. Around the table and between rounds, students had time to meet one another and celebrate together.",
      ],
      highlights: [
        "Community potluck",
        "Games and prizes",
        "Time with fellow members",
        "New friendships",
        "Thanksgiving traditions",
      ],
      alt: "Students talking in a circle beside the Friendsgiving potluck table",
      detailAlt: "Friends serving themselves from shared dishes at the potluck",
    },
    vi: {
      title: "VISA Friendsgiving 2026",
      meta: "25 tháng 11 năm 2026 · 18:00–21:00",
      summary:
        "Các thành viên mang món ăn đến góp chung, cùng ngồi lại bên bàn tiệc Lễ Tạ ơn và làm quen với bạn mới.",
      paragraphs: [
        "Với những bạn đón Lễ Tạ ơn xa nhà, Friendsgiving là dịp ngồi lại cùng mọi người ngoài giờ học. Các thành viên mang món ăn đến góp chung, để bạn mới và bạn cũ dễ bắt chuyện bên bàn tiệc.",
        "Sau bữa ăn, mọi người cùng chơi trò chơi và nhận phần thưởng. Giữa những lượt chơi, các bạn có thêm thời gian làm quen và đón mừng ngày lễ cùng nhau.",
      ],
      highlights: [
        "Tiệc góp món",
        "Trò chơi và phần thưởng",
        "Giao lưu giữa các thành viên",
        "Kết bạn mới",
        "Cùng đón Lễ Tạ ơn",
      ],
      alt: "Các bạn ngồi thành vòng tròn trò chuyện bên bàn tiệc Friendsgiving",
      detailAlt:
        "Các bạn cùng lấy thức ăn từ những món mọi người mang đến góp vui",
    },
  },
{
    art: "tabling-2026",
    slug: "tabling-2026",
    date: "2026",
    cover: {
      src: "/event-tabling-2026-group.jpg",
      width: 900,
      height: 1200,
      objectPosition: "center 35%",
      alt: { en: "Visitors pose with a handmade VISA UCR photo frame at an outdoor campus booth", vi: "Khách tham quan tạo dáng cùng khung ảnh VISA UCR tự làm tại gian hàng ngoài trời" },
      caption: { en: "A handmade frame invited visitors to stop for a photo", vi: "Khung ảnh tự làm mời khách ghé lại chụp hình" },
    },
    photos: [
      {
        src: "/event-tabling-2026-frame-booth.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Two people smile inside the VISA frame at the club booths",
          vi: "Hai bạn mỉm cười trong khung ảnh VISA tại khu gian hàng",
        },
        caption: { en: "Visitors pose at the handmade VISA photo frame", vi: "Khách tham quan tạo dáng với khung ảnh VISA tự làm" },
      },
      {
        src: "/event-tabling-2026-frame-walkway.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Two visitors hold the VISA photo frame along the walkway",
          vi: "Hai bạn cầm khung ảnh VISA trên lối đi giữa các gian hàng",
        },
        caption: { en: "A quick photo on the campus walkway", vi: "Một tấm hình lưu niệm trên lối đi trong trường" },
      },
    ],
    en: {
      title: "Tabling 2026",
      meta: "2026 · UC Riverside",
      summary: "VISA UCR met students at its campus table and invited visitors to take photos with the club’s handmade frame.",
      paragraphs: [
        "VISA UCR set up alongside other campus organizations for Tabling 2026. Students stopping by could meet club members and learn more about the Vietnamese student community at UCR.",
        "The club brought a handmade photo frame to the table. Visitors took turns posing with it, leaving the club with a record of the people who stopped to say hello.",
      ],
      highlights: ["Campus outreach", "Meeting club members", "Photos with the VISA frame"],
      alt: "Students visiting outdoor club booths under trees and colorful canopies",
    },
    vi: {
      title: "Gian hàng VISA UCR 2026",
      meta: "2026 · UC Riverside",
      summary: "VISA UCR gặp gỡ sinh viên tại gian hàng trong trường và mời các bạn chụp hình cùng khung ảnh do hội tự làm.",
      paragraphs: [
        "Trong buổi Tabling 2026, VISA UCR mở gian hàng cùng các hội sinh viên khác trong trường. Các bạn ghé qua có dịp làm quen với thành viên của hội và tìm hiểu thêm về cộng đồng sinh viên Việt tại UCR.",
        "Hội mang theo một khung ảnh tự làm để các bạn chụp hình. Những tấm ảnh lưu lại khoảnh khắc của các bạn đã ghé gian hàng chào hỏi và làm quen.",
      ],
      highlights: ["Giao lưu trong trường", "Làm quen với thành viên của hội", "Chụp hình cùng khung ảnh VISA"],
      alt: "Sinh viên ghé các gian hàng ngoài trời dưới bóng cây và những mái che nhiều màu",
    },
  },
{
    art: "full-moon",
    slug: "full-moon-festival-night-2026",
    detailArt: "star-lanterns",
    date: "2026-09-15",
    cover: { src: "/event-full-moon-2026-group.jpg", width: 1200, height: 798, alt: { en: "Volunteers and guests pose beneath lion heads at the 2026 Mid-Autumn gathering", vi: "Tình nguyện viên và khách tham dự chụp ảnh dưới đầu lân tại buổi gặp mặt Trung Thu năm 2026" }, caption: { en: "The 2026 Mid-Autumn gathering in Ho Chi Minh City", vi: "Buổi gặp mặt Trung Thu năm 2026 tại Thành phố Hồ Chí Minh" } },
    photos: [
      {
        src: "/event-full-moon-2026-gift-table.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "A person arranges wrapped gifts at a table beside the festival stage",
          vi: "Một bạn sắp xếp những phần quà đã gói trên bàn cạnh sân khấu",
        },
        caption: { en: "Wrapped gifts prepared beside the stage", vi: "Những phần quà được chuẩn bị bên cạnh sân khấu" },
      },
      {
        src: "/event-full-moon-2026-stage.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Participants hold certificates on the Mid-Autumn Festival stage",
          vi: "Các bạn cầm giấy chứng nhận trên sân khấu Đêm Hội Trăng Rằm",
        },
        caption: { en: "Participants on the Vui hội trăng rằm 2026 stage", vi: "Khách tham dự trên sân khấu Vui hội trăng rằm 2026" },
      },
      {
        src: "/event-full-moon-2026-courtyard.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Festival guests gather in a courtyard beneath a blue-and-white canopy",
          vi: "Khách tham dự tập trung trong sân dưới mái che sọc xanh trắng",
        },
        caption: { en: "Guests gather beneath a blue-and-white canopy", vi: "Khách tham dự tụ họp dưới mái che sọc xanh trắng" },
      },
    ],
    en: {
      title: "Full Moon Festival Night",
      meta: "September 15, 2026 · Ho Chi Minh City",
      summary:
        "Volunteers shared mooncakes and lanterns with people in need, bringing a Vietnamese Mid-Autumn tradition into the community.",
      paragraphs: [
        "At the 2026 Vui hội trăng rằm in Ho Chi Minh City on September 15, volunteers helped bring the Mid-Autumn celebration to the community. Its Vietnamese theme was “Trung Thu Kết Nối – Vẹn Vị Yêu Thương” (“Mid-Autumn: Connecting Hearts, Sharing Love”).",
        "VISA members took part in sharing mooncakes and lanterns. The familiar holiday traditions made the gathering memorable and gave volunteers a way to celebrate together with local guests.",
      ],
      highlights: [
        "Community volunteering",
        "Mooncake and lantern distribution",
        "Vietnamese cultural traditions",
        "Social responsibility",
        "Charitable outreach",
      ],
      alt: "Star lanterns and colorful paper lanterns beside rows of wrapped mooncakes",
      detailAlt: "A volunteer arranging star lanterns on the festival backdrop",
      caption: "Getting ready for Full Moon Festival Night",
    },
    vi: {
      title: "Đêm Hội Trăng Rằm",
      meta: "15 tháng 9, 2026 · Thành phố Hồ Chí Minh",
      summary:
        "Các bạn tình nguyện viên trao bánh Trung Thu và lồng đèn, mang niềm vui Tết Đoàn viên đến những người cần được sẻ chia.",
      paragraphs: [
        "Ngày 15 tháng 9 năm 2026, các tình nguyện viên cùng tham gia chương trình Vui hội trăng rằm tại Thành phố Hồ Chí Minh. Chủ đề tiếng Việt là “Trung Thu Kết Nối – Vẹn Vị Yêu Thương”, được diễn đạt bằng tiếng Anh là “Mid-Autumn: Connecting Hearts, Sharing Love.”",
        "Thành viên VISA góp sức trao bánh Trung Thu và lồng đèn. Những nét quen thuộc của ngày lễ khiến buổi gặp mặt đáng nhớ và giúp các bạn cùng đón Trung Thu với khách tham dự địa phương.",
      ],
      highlights: [
        "Tình nguyện vì cộng đồng",
        "Trao bánh Trung Thu và lồng đèn",
        "Gìn giữ văn hóa Việt",
        "Trách nhiệm xã hội",
        "Sẻ chia với người có hoàn cảnh khó khăn",
      ],
      alt: "Đèn ông sao và đèn giấy nhiều màu bên những hàng bánh Trung Thu đã gói sẵn",
      detailAlt: "Một tình nguyện viên đang treo đèn ông sao lên phông sân khấu",
      caption: "Chuẩn bị cho Đêm Hội Trăng Rằm",
    },
  },
{
    art: "gathering",
    slug: "tet-with-the-consulate-2026",
    date: "2026",
    en: {
      title: "Tết with the Consulate",
      meta: "2026 · Year of the Horse",
      summary:
        "VISA UCR representatives joined Vietnamese community members from across California to welcome the Year of the Horse.",
      paragraphs: [
        "At the start of the Year of the Horse, VISA UCR representatives joined the New Year gathering hosted by the Consulate General of Vietnam in San Francisco. They heard from Consul General Hoàng Anh Tuấn and met members of Vietnamese communities across California.",
        "The gathering gave the representatives a chance to share their experience as international students and meet Vietnamese community members beyond campus. The red Mừng Xuân Quê Hương image in this archive is a community photo; its connection to the Consulate gathering is not documented.",
      ],
      highlights: [
        "Consular and community engagement",
        "Professional connections",
        "Vietnamese international student representation",
        "Cultural exchange",
        "Connections across generations",
      ],
      alt: "Five guests in front of a red Mừng Xuân Quê Hương backdrop and flags",
      caption: "Community archive photo · Mừng Xuân Quê Hương; event connection unconfirmed",
    },
    vi: {
      title: "Tết cùng Lãnh sự quán",
      meta: "2026 · Xuân Bính Ngọ",
      summary:
        "Đại diện VISA UCR cùng cộng đồng người Việt tại California gặp gỡ đầu năm và đón xuân Bính Ngọ.",
      paragraphs: [
        "Đầu xuân Bính Ngọ 2026, đại diện VISA UCR tham dự buổi gặp mặt do Tổng Lãnh sự quán Việt Nam tại San Francisco tổ chức. Các bạn lắng nghe Tổng Lãnh sự Hoàng Anh Tuấn chia sẻ và gặp gỡ cộng đồng người Việt từ nhiều nơi ở California.",
        "Buổi gặp mặt là dịp để các bạn chia sẻ trải nghiệm du học và làm quen với cộng đồng người Việt bên ngoài khuôn viên trường. Ảnh phông đỏ Mừng Xuân Quê Hương trong kho lưu trữ là ảnh cộng đồng; tư liệu hiện có chưa xác nhận ảnh này được chụp tại buổi gặp với Lãnh sự quán.",
      ],
      highlights: [
        "Giao lưu với Tổng Lãnh sự quán và cộng đồng",
        "Kết nối nghề nghiệp",
        "Đại diện du học sinh Việt Nam",
        "Trao đổi văn hóa",
        "Gắn kết các thế hệ",
      ],
      alt: "Năm vị khách đứng trước phông nền đỏ Mừng Xuân Quê Hương và những lá cờ",
      caption: "Ảnh lưu trữ cộng đồng · Mừng Xuân Quê Hương; chưa xác nhận liên quan đến sự kiện",
    },
  },
{
    art: "lanterns",
    slug: "tet-ve-nha-6",
    detailArt: "speakers",
    photos: [
      {
        src: "/event-tet-ve-nha-6-1.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "Tết Về Nhà 2026 recap collage with red lanterns and portraits of guests",
          vi: "Ảnh tổng kết Tết Về Nhà 2026 với đèn lồng đỏ và chân dung khách tham dự",
        },
        caption: { en: "Lanterns and guest portraits from Tết Về Nhà 2026", vi: "Đèn lồng và chân dung khách tham dự Tết Về Nhà 2026" },
      },
      {
        src: "/event-tet-ve-nha-6-2.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "A collage of guests in áo dài, a lion dance, and food shared at the celebration",
          vi: "Ảnh ghép khách mặc áo dài, múa lân và bữa ăn chung tại buổi đón Tết",
        },
        caption: { en: "Áo dài, lion dance, and a shared meal", vi: "Áo dài, múa lân và bữa ăn sum họp" },
      },
      {
        src: "/event-tet-ve-nha-6-3.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "A collage of the presenters, families and VISA UCR members ringing in the New Year",
          vi: "Ảnh ghép người dẫn chương trình, các gia đình và thành viên VISA UCR cùng đón năm mới",
        },
        caption: { en: "Families and VISA UCR members celebrating together", vi: "Các gia đình và thành viên VISA UCR cùng đón năm mới" },
      },
      {
        src: "/event-tet-ve-nha-6-4.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "A group portrait beneath the red Tết backdrop, framed by smaller photos from the gathering",
          vi: "Ảnh chụp chung trước phông Tết màu đỏ, bên cạnh những ảnh nhỏ từ buổi sum họp",
        },
        caption: { en: "A group portrait from the celebration", vi: "Ảnh chụp chung tại buổi đón Tết" },
      },
      {
        src: "/event-tet-ve-nha-6-photo-01.jpg",
        width: 2300,
        height: 1532,
        alt: {
          en: "A reserved table card labeled Tết Về Nhà 6 among red spring decorations",
          vi: "Thẻ giữ chỗ ghi Tết Về Nhà 6 giữa những vật trang trí mùa xuân màu đỏ",
        },
        caption: {
          en: "A reserved table at Tết Về Nhà 6",
          vi: "Bàn được giữ chỗ tại Tết Về Nhà 6",
        },
      },
      {
        src: "/event-tet-ve-nha-6-photo-02.jpg",
        width: 1024,
        height: 1522,
        alt: {
          en: "Two volunteers attach red material to the Tết backdrop",
          vi: "Hai tình nguyện viên dán vật liệu màu đỏ lên phông Tết",
        },
        caption: {
          en: "Volunteers prepare the red photo backdrop",
          vi: "Tình nguyện viên chuẩn bị phông chụp hình màu đỏ",
        },
      },
      {
        src: "/event-tet-ve-nha-6-photo-03.jpg",
        width: 2290,
        height: 1520,
        alt: {
          en: "A speaker holds a microphone beside a screen showing a 2026 New Year greeting",
          vi: "Diễn giả cầm micro bên màn hình chiếu lời chúc năm mới 2026",
        },
        caption: {
          en: "A speaker addresses guests during the Tết gathering",
          vi: "Diễn giả chia sẻ với khách tham dự buổi gặp mặt ngày Tết",
        },
      },
      {
        src: "/event-tet-ve-nha-6-photo-04.jpg",
        width: 2306,
        height: 1508,
        alt: {
          en: "Two presenters speak onstage beside a slide introducing VISAnet at UCR",
          vi: "Hai người dẫn chương trình phát biểu cạnh slide giới thiệu VISAnet tại UCR",
        },
        caption: {
          en: "Presenters introduce VISAnet at UCR",
          vi: "Người dẫn chương trình giới thiệu VISAnet tại UCR",
        },
      },
    ],
    en: {
      title: "Tết Về Nhà 6",
      meta: "Lunar New Year · Irvine",
      summary:
        "At Tết Về Nhà 6 in Irvine, Vietnamese students, families, and community members shared familiar Tết traditions.",
      paragraphs: [
        "Tết Về Nhà 6 brought the Vietnamese community together in Irvine for Lunar New Year. Guests caught up over food, watched a lion dance, and posed for a group photo that brought children and adults into the same frame.",
        "For students spending Tết away from family, sharing those traditions brought some of the warmth of home to the celebration. The available recap confirms Irvine, but does not give the exact date, venue, or VISA UCR’s organizing role.",
      ],
      highlights: [
        "Vietnamese traditions",
        "Lunar New Year festivities",
        "Community reunions",
        "Passing on cultural customs",
        "International student participation",
      ],
      alt: "Two guests talking among red lanterns and flowering branches at a Tết gathering",
      detailAlt: "Three presenters on a stage decorated for Tết",
      caption: "From the VISA Tết photo archive",
    },
    vi: {
      title: "Tết Về Nhà 6",
      meta: "Tết Nguyên đán · Irvine",
      summary:
        "Tại Irvine, những người con xa quê cùng đón Tết bên những món ăn quen thuộc và những câu chuyện về nhà.",
      paragraphs: [
        "Tết Về Nhà 6 là dịp để sinh viên, gia đình và cộng đồng người Việt sum họp tại Irvine. Mọi người trò chuyện bên bàn ăn, xem múa lân rồi cùng chụp ảnh, có cả người lớn lẫn trẻ nhỏ.",
        "Với những bạn đón Tết xa gia đình, được cùng nhau gìn giữ phong tục quen thuộc cũng mang lại cảm giác ấm áp như ở nhà. Tư liệu hiện có xác nhận địa điểm chung là Irvine nhưng chưa ghi ngày, địa điểm tổ chức cụ thể hay vai trò tổ chức của VISA UCR.",
      ],
      highlights: [
        "Phong tục Việt Nam",
        "Đón Tết Nguyên đán",
        "Sum họp cộng đồng",
        "Gìn giữ và trao truyền văn hóa",
        "Kết nối du học sinh",
      ],
      alt: "Hai vị khách trò chuyện bên cành hoa và đèn lồng đỏ trong buổi đón Tết",
      detailAlt: "Ba bạn phát biểu trên sân khấu trang trí đón Tết",
      caption: "Ảnh lưu niệm ngày Tết của VISA",
    },
  },
{
    art: "vn-yield-2026",
    slug: "ucr-admitted-student-celebration-2026",
    date: "2026",
    cover: { src: "/event-vn-yield-2026-a.jpg", width: 1200, height: 560, alt: { en: "Admitted students and guests pose beside UCR letters at a 2026 celebration in Vietnam", vi: "Học sinh trúng tuyển và khách mời chụp ảnh cạnh chữ UCR tại buổi gặp mặt năm 2026 ở Việt Nam" }, caption: { en: "Admitted students and guests at the UCR gathering", vi: "Học sinh trúng tuyển và khách mời tại buổi gặp mặt UCR" } },
    photos: [
      {
        src: "/event-vn-yield-2026-b.jpg",
        width: 801,
        height: 1200,
        alt: {
          en: "A Scotty the Bear cutout in a blue Highlander jersey",
          vi: "Mô hình linh vật gấu Scotty mặc áo Highlander màu xanh",
        },
      },
      {
        src: "/event-vn-yield-2026-c.jpg",
        width: 801,
        height: 1200,
        alt: {
          en: "UC Riverside materials and a Scotty the Bear cutout on a table",
          vi: "Tài liệu UC Riverside và hình gấu Scotty được bày trên bàn",
        },
      },
    ],
    en: {
      title: "UCR Admitted Student Celebration 2026",
      meta: "2026 · Vietnam",
      summary: "The 2026 archive shows admitted students and guests gathered beside UCR letters in Vietnam.",
      paragraphs: [
        "Guests posed for a group photo beside large UCR letters at the 2026 celebration.",
        "The photo archive also includes a Scotty the Bear cutout and UCR information materials. The city, presentation details, and VISA UCR’s involvement are not confirmed in the available notes.",
      ],
      highlights: ["Admitted students", "Group portrait", "Highlander spirit"],
      alt: "Guests pose for a group photo beside large UCR letters at the 2026 celebration",
    },
    vi: {
      title: "Gặp mặt học sinh trúng tuyển UCR 2026",
      meta: "2026 · Việt Nam",
      summary: "Ảnh lưu trữ năm 2026 ghi lại buổi gặp mặt học sinh trúng tuyển và khách mời bên chữ UCR tại Việt Nam.",
      paragraphs: [
        "Khách tham dự chụp ảnh chung bên cạnh những chữ cái UCR tại buổi gặp mặt năm 2026.",
        "Kho ảnh còn có mô hình gấu Scotty và tài liệu về UCR. Tư liệu hiện có chưa xác nhận thành phố, nội dung thuyết trình hay sự tham gia của VISA UCR.",
      ],
      highlights: ["Tân sinh viên", "Ảnh chụp chung", "Tinh thần Highlander"],
      alt: "Khách tham dự chụp ảnh chung cạnh các chữ cái UCR tại buổi gặp gỡ năm 2026",
    },
  },
{
    art: "vn-yield-2025",
    slug: "ucr-admitted-student-celebration-2025",
    date: "2025",
    cover: { src: "/event-vn-yield-2025-a.jpg", width: 1200, height: 801, alt: { en: "Guests pose with UCR signs at the 2025 admitted student gathering in Ho Chi Minh City", vi: "Khách tham dự chụp ảnh cùng bảng UCR tại buổi gặp mặt năm 2025 ở Thành phố Hồ Chí Minh" }, caption: { en: "A group photo at the Ho Chi Minh City gathering", vi: "Ảnh chụp chung tại buổi gặp mặt ở Thành phố Hồ Chí Minh" } },
    photos: [
      {
        src: "/event-vn-yield-2025-b.jpg",
        width: 1200,
        height: 801,
        alt: {
          en: "Guests sit at round tables facing a presentation at the 2025 celebration",
          vi: "Khách ngồi quanh các bàn tròn và theo dõi phần trình bày tại buổi gặp gỡ năm 2025",
        },
        caption: { en: "Guests listen during the campus presentation", vi: "Khách tham dự lắng nghe phần giới thiệu về trường" },
      },
    ],
    en: {
      title: "UCR Admitted Student Celebration 2025",
      meta: "2025 · Ho Chi Minh City",
      summary: "UCR welcomed admitted students at a 2025 gathering in Ho Chi Minh City.",
      paragraphs: [
        "At UCR’s 2025 Admitted Student Celebration in Ho Chi Minh City, guests gathered for a campus presentation. The available notes do not record the questions students asked.",
        "Attendees also posed with UCR signs in front of the event backdrop, leaving a student-facing photo of the gathering.",
      ],
      highlights: ["Admitted students", "Campus presentation", "UCR photo booth"],
      alt: "Five guests hold UCR signs in front of the 2025 celebration backdrop",
    },
    vi: {
      title: "Gặp mặt học sinh trúng tuyển UCR 2025",
      meta: "2025 · Thành phố Hồ Chí Minh",
      summary: "Buổi gặp mặt học sinh trúng tuyển UCR năm 2025 diễn ra tại Thành phố Hồ Chí Minh.",
      paragraphs: [
        "Tại buổi gặp mặt học sinh trúng tuyển UCR năm 2025 ở Thành phố Hồ Chí Minh, khách tham dự nghe giới thiệu về trường. Tư liệu hiện có không ghi lại các câu hỏi của học sinh.",
        "Các bạn cũng chụp ảnh với những tấm bảng UCR trước phông sự kiện, lưu lại khoảnh khắc của buổi gặp mặt.",
      ],
      highlights: ["Tân sinh viên", "Giới thiệu về trường", "Chụp ảnh cùng bảng UCR"],
      alt: "Năm người cầm bảng UCR và chụp ảnh trước phông sự kiện năm 2025",
    },
  },
{
    art: "vn-yield-2024",
    slug: "ucr-admitted-student-celebration-2024",
    date: "2024",
    cover: { src: "/event-vn-yield-2024-group.jpg", width: 1200, height: 672, alt: { en: "Guests pose in front of the 2024 UCR admitted student celebration backdrop", vi: "Khách tham dự chụp ảnh trước phông buổi gặp mặt học sinh trúng tuyển UCR năm 2024" }, caption: { en: "Guests at the 2024 UCR gathering", vi: "Khách tham dự buổi gặp mặt UCR năm 2024" } },
    photos: [
      {
        src: "/event-vn-yield-2024-alumni.jpg",
        width: 1200,
        height: 800,
        alt: {
          en: "A speaker addresses seated guests at the 2024 celebration",
          vi: "Một diễn giả phát biểu trước khách tham dự buổi chúc mừng năm 2024",
        },
      },
    ],
    en: {
      title: "UCR Admitted Student Celebration 2024",
      meta: "2024 · Vietnam",
      summary: "UCR celebrated newly admitted students at its 2024 Vietnam gathering.",
      paragraphs: [
        "The archive shows guests gathered for UC Riverside’s 2024 Admitted Student Celebration in Vietnam. The city and speaker are not identified in the available event notes.",
        "Attendees listened to a speaker and came together for a group photo in front of the UCR stage.",
      ],
      highlights: ["Admitted students", "Guest remarks", "Group portrait"],
      alt: "Guests pose together in front of the blue UCR Admitted Student Celebration backdrop",
    },
    vi: {
      title: "Gặp mặt học sinh trúng tuyển UCR 2024",
      meta: "2024 · Việt Nam",
      summary: "UCR chúc mừng các bạn mới trúng tuyển tại buổi gặp gỡ ở Việt Nam năm 2024.",
      paragraphs: [
        "Ảnh lưu trữ ghi lại buổi chúc mừng các bạn trúng tuyển UC Riverside năm 2024 tại Việt Nam.",
        "Khách tham dự lắng nghe phần chia sẻ rồi cùng chụp ảnh trước sân khấu UCR. Tư liệu hiện có chưa ghi thành phố hoặc tên diễn giả.",
      ],
      highlights: ["Tân sinh viên", "Chia sẻ tại sự kiện", "Ảnh chụp chung"],
      alt: "Khách tham dự chụp ảnh chung trước phông xanh của buổi chúc mừng tân sinh viên UCR",
    },
  },
{
    art: "vn-education-fair",
    slug: "aae-education-fair",
    cover: { src: "/event-vn-education-fair.jpg", width: 1200, height: 800, alt: { en: "A visitor speaks with a UCR representative at an education fair", vi: "Khách tham quan trò chuyện với đại diện UCR tại triển lãm giáo dục" }, caption: { en: "A visitor asks a UCR representative about the university", vi: "Khách tham quan hỏi đại diện UCR về trường" } },
    en: {
      title: "AAE Education Fair",
      meta: "Vietnam · Education fair",
      summary: "Visitors met UCR at an AAE education fair in Vietnam.",
      paragraphs: [
        "UCR was represented at the AAE Education Fair. The archive photo shows a one-on-one conversation at the university’s table.",
        "The photo preserves one moment of the fair: a visitor and a representative talking across the UCR table. The archive does not identify the fair’s city, date, or discussion topics.",
      ],
      highlights: ["Education fair", "One-on-one conversations", "UC Riverside information"],
      alt: "A visitor in a pink jacket talks with a UCR representative at the education fair",
    },
    vi: {
      title: "Triển lãm giáo dục AAE",
      meta: "Việt Nam · Triển lãm giáo dục",
      summary: "Khách tham dự gặp gỡ đại diện UCR tại triển lãm giáo dục AAE ở Việt Nam.",
      paragraphs: [
        "UCR có mặt tại triển lãm giáo dục AAE. Ảnh lưu trữ ghi lại một cuộc trò chuyện trực tiếp tại bàn thông tin của trường.",
        "Ảnh lưu giữ một khoảnh khắc tại hội chợ: khách tham quan trò chuyện với đại diện UCR bên bàn thông tin. Tư liệu chưa ghi thành phố, ngày tổ chức hay chủ đề trao đổi.",
      ],
      highlights: ["Triển lãm giáo dục", "Trao đổi trực tiếp", "Thông tin về UC Riverside"],
      alt: "Một bạn mặc áo khoác hồng trò chuyện với đại diện UCR tại triển lãm giáo dục",
    },
  },
{
    art: "vn-school-visits",
    slug: "ucr-school-visits-vietnam",
    cover: { src: "/event-vn-school-hanoi.jpg", width: 1200, height: 900, alt: { en: "Students visit a UCR information table at Concordia International School Hanoi", vi: "Học sinh ghé bàn thông tin UCR tại Trường Quốc tế Concordia Hà Nội" }, caption: { en: "UCR outreach at Concordia International School Hanoi", vi: "UCR tiếp cận học sinh tại Trường Quốc tế Concordia Hà Nội" } },
    photos: [
      {
        src: "/event-vn-school-hcmc.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "A student speaks with a UCR representative at Saigon South International School",
          vi: "Học sinh trò chuyện với đại diện UCR tại Trường Quốc tế Nam Sài Gòn",
        },
        caption: { en: "UCR outreach at Saigon South International School, Ho Chi Minh City", vi: "UCR tiếp cận học sinh tại Trường Quốc tế Nam Sài Gòn, Thành phố Hồ Chí Minh" },
      },
    ],
    en: {
      title: "UCR School Visits in Vietnam",
      meta: "Vietnam · School outreach",
      summary: "UCR representatives met students during school visits in Hanoi and Ho Chi Minh City.",
      paragraphs: [
        "The archive photos identify UCR outreach at Concordia International School Hanoi and Saigon South International School. The dates are not documented here; these are UCR outreach photos, and the available notes do not establish VISA UCR participation.",
        "Students could stop by the UCR table, browse materials, and talk with a representative.",
      ],
      highlights: ["School visits", "Student conversations", "UCR information"],
      alt: "Visitors stop at a UCR information table at Concordia International School Hanoi",
    },
    vi: {
      title: "UCR thăm các trường tại Việt Nam",
      meta: "Việt Nam · Gặp gỡ học sinh",
      summary: "Đại diện UCR gặp gỡ học sinh tại các trường ở Hà Nội và Thành phố Hồ Chí Minh.",
      paragraphs: [
        "Ảnh lưu trữ ghi lại hoạt động tiếp cận của UCR tại Trường Quốc tế Concordia Hà Nội và Trường Quốc tế Nam Sài Gòn. Tư liệu này chưa ghi ngày diễn ra và chưa xác nhận VISA UCR tham gia.",
        "Các bạn có thể ghé bàn thông tin, xem tài liệu và trò chuyện với đại diện UCR.",
      ],
      highlights: ["Thăm trường", "Trò chuyện với học sinh", "Thông tin về UCR"],
      alt: "Các bạn ghé bàn thông tin UCR tại Trường Quốc tế Concordia Hà Nội",
    },
  }
];
