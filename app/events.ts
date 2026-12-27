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
};

export type ClubEvent = {
  art: string;
  detailArt?: string;
  date?: string;
  cover?: Omit<EventPhoto, "alt">;
  photos?: EventPhoto[];
  en: Story;
  vi: Story;
};

export const events: ClubEvent[] = [
  {
    art: "vn-school-visits",
    cover: { src: "/event-vn-school-hanoi.jpg", width: 1200, height: 900 },
    photos: [
      {
        src: "/event-vn-school-hcmc.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "A visitor speaks with a UCR representative at Saigon South International School",
          vi: "Một bạn trò chuyện với đại diện UCR tại Trường Quốc tế Nam Sài Gòn",
        },
      },
    ],
    en: {
      title: "UCR School Visits in Vietnam",
      meta: "Vietnam · School outreach",
      summary: "UCR representatives met students during school visits in Hanoi and Ho Chi Minh City.",
      paragraphs: [
        "These archive photos show UCR outreach at Concordia International School Hanoi and Saigon South International School.",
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
        "Những ảnh lưu trữ ghi lại các buổi gặp gỡ tại Trường Quốc tế Concordia Hà Nội và Trường Quốc tế Nam Sài Gòn.",
        "Các bạn có thể ghé bàn thông tin, xem tài liệu và trò chuyện với đại diện UCR.",
      ],
      highlights: ["Thăm trường", "Trò chuyện với học sinh", "Thông tin về UCR"],
      alt: "Các bạn ghé bàn thông tin UCR tại Trường Quốc tế Concordia Hà Nội",
    },
  },
  {
    art: "vn-education-fair",
    cover: { src: "/event-vn-education-fair.jpg", width: 1200, height: 800 },
    en: {
      title: "AAE Education Fair",
      meta: "Vietnam · Education fair",
      summary: "Visitors met UCR at an AAE education fair in Vietnam.",
      paragraphs: [
        "UCR was represented at the AAE Education Fair. The archive photo shows a one-on-one conversation at the university’s table.",
        "Visitors could ask questions and take home information about studying at UC Riverside.",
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
        "Khách tham dự có thể đặt câu hỏi và mang về tài liệu tìm hiểu việc học tại UC Riverside.",
      ],
      highlights: ["Triển lãm giáo dục", "Trao đổi trực tiếp", "Thông tin về UC Riverside"],
      alt: "Một bạn mặc áo khoác hồng trò chuyện với đại diện UCR tại triển lãm giáo dục",
    },
  },
  {
    art: "vn-yield-2024",
    date: "2024",
    cover: { src: "/event-vn-yield-2024-group.jpg", width: 1200, height: 672 },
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
        "The archive shows guests gathered for UC Riverside’s 2024 Admitted Student Celebration in Vietnam.",
        "Attendees listened to a speaker and came together for a group photo in front of the UCR stage.",
      ],
      highlights: ["Admitted students", "Guest remarks", "Group portrait"],
      alt: "Guests pose together in front of the blue UCR Admitted Student Celebration backdrop",
    },
    vi: {
      title: "Chúc mừng tân sinh viên UCR 2024",
      meta: "2024 · Việt Nam",
      summary: "UCR chúc mừng các bạn mới trúng tuyển tại buổi gặp gỡ ở Việt Nam năm 2024.",
      paragraphs: [
        "Ảnh lưu trữ ghi lại buổi chúc mừng các bạn trúng tuyển UC Riverside năm 2024 tại Việt Nam.",
        "Khách tham dự lắng nghe phần chia sẻ và cùng chụp ảnh trước sân khấu của UCR.",
      ],
      highlights: ["Tân sinh viên", "Chia sẻ tại sự kiện", "Ảnh chụp chung"],
      alt: "Khách tham dự chụp ảnh chung trước phông xanh của buổi chúc mừng tân sinh viên UCR",
    },
  },
  {
    art: "vn-yield-2025",
    date: "2025",
    cover: { src: "/event-vn-yield-2025-a.jpg", width: 1200, height: 801 },
    photos: [
      {
        src: "/event-vn-yield-2025-b.jpg",
        width: 1200,
        height: 801,
        alt: {
          en: "Guests sit at round tables facing a presentation at the 2025 celebration",
          vi: "Khách ngồi quanh các bàn tròn và theo dõi phần trình bày tại buổi gặp gỡ năm 2025",
        },
      },
    ],
    en: {
      title: "UCR Admitted Student Celebration 2025",
      meta: "2025 · Ho Chi Minh City",
      summary: "UCR welcomed admitted students at a 2025 gathering in Ho Chi Minh City.",
      paragraphs: [
        "At UCR’s 2025 Admitted Student Celebration in Ho Chi Minh City, guests gathered for a campus presentation.",
        "Attendees also posed with UCR signs in front of the event backdrop.",
      ],
      highlights: ["Admitted students", "Campus presentation", "UCR photo booth"],
      alt: "Five guests hold UCR signs in front of the 2025 celebration backdrop",
    },
    vi: {
      title: "Chúc mừng tân sinh viên UCR 2025",
      meta: "2025 · Thành phố Hồ Chí Minh",
      summary: "UCR chào đón các bạn trúng tuyển tại Thành phố Hồ Chí Minh năm 2025.",
      paragraphs: [
        "Tại buổi chúc mừng tân sinh viên UCR năm 2025 ở Thành phố Hồ Chí Minh, khách tham dự cùng nghe giới thiệu về trường.",
        "Các bạn cũng chụp ảnh với những tấm bảng UCR trước phông của sự kiện.",
      ],
      highlights: ["Tân sinh viên", "Giới thiệu về trường", "Chụp ảnh cùng bảng UCR"],
      alt: "Năm người cầm bảng UCR và chụp ảnh trước phông sự kiện năm 2025",
    },
  },
  {
    art: "vn-yield-2026",
    date: "2026",
    cover: { src: "/event-vn-yield-2026-a.jpg", width: 1200, height: 560 },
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
      summary: "UCR brought admitted students together again at its 2026 celebration in Vietnam.",
      paragraphs: [
        "The 2026 archive shows guests posing for a group photo beside large UCR letters.",
        "Scotty the Bear and UCR materials were part of the event setup.",
      ],
      highlights: ["Admitted students", "Group portrait", "Highlander spirit"],
      alt: "Guests pose for a group photo beside large UCR letters at the 2026 celebration",
    },
    vi: {
      title: "Chúc mừng tân sinh viên UCR 2026",
      meta: "2026 · Việt Nam",
      summary: "UCR tiếp tục gặp gỡ và chúc mừng các bạn trúng tuyển tại Việt Nam năm 2026.",
      paragraphs: [
        "Ảnh năm 2026 ghi lại khoảnh khắc khách tham dự chụp ảnh chung bên cạnh những chữ cái UCR cỡ lớn.",
        "Linh vật gấu Scotty và tài liệu về trường cũng được trưng bày tại sự kiện.",
      ],
      highlights: ["Tân sinh viên", "Ảnh chụp chung", "Tinh thần Highlander"],
      alt: "Khách tham dự chụp ảnh chung cạnh các chữ cái UCR tại buổi gặp gỡ năm 2026",
    },
  },
  {
    art: "lanterns",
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
      },
      {
        src: "/event-tet-ve-nha-6-2.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "A collage of guests in áo dài, a lion dance, and food shared at the celebration",
          vi: "Ảnh ghép khách mặc áo dài, múa lân và bữa ăn chung tại buổi đón Tết",
        },
      },
      {
        src: "/event-tet-ve-nha-6-3.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "A collage of the presenters, families and VISA UCR members ringing in the New Year",
          vi: "Ảnh ghép người dẫn chương trình, các gia đình và thành viên VISA UCR cùng đón năm mới",
        },
      },
      {
        src: "/event-tet-ve-nha-6-4.jpg",
        width: 960,
        height: 1200,
        alt: {
          en: "A group portrait beneath the red Tết backdrop, framed by smaller photos from the gathering",
          vi: "Ảnh chụp chung trước phông Tết màu đỏ, bên cạnh những ảnh nhỏ từ buổi sum họp",
        },
      },
    ],
    en: {
      title: "Tết Về Nhà 6",
      meta: "Lunar New Year · Irvine",
      summary:
        "In Irvine, Vietnamese students and families living far from home came together over familiar flavors and stories of Tết.",
      paragraphs: [
        "Tết Về Nhà 6 brought the Vietnamese community together in Irvine for Lunar New Year. International students and others living away from Vietnam joined people from near and far to share stories and enjoy traditional holiday food.",
        "For students spending Tết away from family, celebrating together was a way to keep familiar customs alive and build a sense of home in California.",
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
        "Tết Về Nhà 6 là dịp để cộng đồng người Việt sum họp tại Irvine. Du học sinh và những người đang sống xa quê từ nhiều nơi tìm về, cùng nhau kể chuyện và thưởng thức hương vị ngày Tết.",
        "Với những bạn không thể về ăn Tết cùng gia đình, được quây quần bên nhau cũng là một cách gìn giữ phong tục quê nhà và tìm thấy cảm giác thân thuộc ở California.",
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
    art: "gathering",
    date: "2026",
    en: {
      title: "Tết with the Consulate",
      meta: "2026 · Year of the Horse",
      summary:
        "VISA UCR representatives joined Vietnamese community members from across California to welcome the Year of the Horse.",
      paragraphs: [
        "The Consulate General of Vietnam in San Francisco hosted a New Year gathering for Tết 2026. VISA UCR representatives heard remarks from Consul General Hoàng Anh Tuấn and met members of California’s Vietnamese community.",
        "The gathering connected international students with people across generations and professional circles. VISA UCR thanks the Consulate General for bringing the community together.",
      ],
      highlights: [
        "Consular and community engagement",
        "Professional connections",
        "Vietnamese international student representation",
        "Cultural exchange",
        "Connections across generations",
      ],
      alt: "Five guests in front of a red Mừng Xuân Quê Hương backdrop and flags",
      caption: "Community archive · Mừng Xuân Quê Hương",
    },
    vi: {
      title: "Tết cùng Lãnh sự quán",
      meta: "2026 · Xuân Bính Ngọ",
      summary:
        "Đại diện VISA UCR cùng cộng đồng người Việt tại California gặp gỡ đầu năm và đón xuân Bính Ngọ.",
      paragraphs: [
        "Trong những ngày đầu xuân Bính Ngọ 2026, đại diện VISA UCR đã tham dự buổi gặp mặt do Tổng Lãnh sự quán Việt Nam tại San Francisco tổ chức. Các bạn lắng nghe chia sẻ của Tổng Lãnh sự Hoàng Anh Tuấn và giao lưu với cộng đồng người Việt tại California.",
        "Buổi gặp gỡ giúp du học sinh kết nối với người Việt thuộc nhiều thế hệ và ngành nghề. VISA UCR chân thành cảm ơn Tổng Lãnh sự quán đã tổ chức buổi sum họp đầu năm.",
      ],
      highlights: [
        "Giao lưu với Tổng Lãnh sự quán và cộng đồng",
        "Kết nối nghề nghiệp",
        "Đại diện du học sinh Việt Nam",
        "Trao đổi văn hóa",
        "Gắn kết các thế hệ",
      ],
      alt: "Năm vị khách đứng trước phông nền đỏ Mừng Xuân Quê Hương và những lá cờ",
      caption: "Ảnh cộng đồng · Mừng Xuân Quê Hương",
    },
  },
  {
    art: "full-moon",
    detailArt: "star-lanterns",
    photos: [
      {
        src: "/event-full-moon-2026-group.jpg",
        width: 1200,
        height: 798,
        alt: {
          en: "A group portrait at the Mid-Autumn celebration, framed by red and yellow lion heads",
          vi: "Ảnh chụp chung tại buổi đón Trung Thu, hai bên là đầu lân đỏ và vàng",
        },
      },
      {
        src: "/event-full-moon-2026-gift-table.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "A person arranges wrapped gifts at a table beside the festival stage",
          vi: "Một bạn sắp xếp những phần quà đã gói trên bàn cạnh sân khấu",
        },
      },
      {
        src: "/event-full-moon-2026-stage.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Participants hold certificates on the Mid-Autumn Festival stage",
          vi: "Các bạn cầm giấy chứng nhận trên sân khấu Đêm Hội Trăng Rằm",
        },
      },
      {
        src: "/event-full-moon-2026-courtyard.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Festival guests gather in a courtyard beneath a blue-and-white canopy",
          vi: "Khách tham dự tập trung trong sân dưới mái che sọc xanh trắng",
        },
      },
    ],
    en: {
      title: "Full Moon Festival Night",
      meta: "Mid-Autumn Festival · Service",
      summary:
        "Volunteers shared mooncakes and lanterns with people in need, bringing a Vietnamese Mid-Autumn tradition into the community.",
      paragraphs: [
        "Đêm Hội Trăng Rằm carried the theme “Connecting Hearts, Sharing Love.” Members marked the Mid-Autumn Festival by giving traditional mooncakes and lanterns to people in need.",
        "Each gift paired a familiar part of Vietnamese childhood with an act of care. For members, the festival offered a way to volunteer together and share the meaning of a holiday about reunion.",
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
      meta: "Trung Thu · Thiện nguyện",
      summary:
        "Các bạn tình nguyện viên trao bánh Trung Thu và lồng đèn, mang niềm vui Tết Đoàn viên đến những người cần được sẻ chia.",
      paragraphs: [
        "Với chủ đề “Trung Thu Kết Nối – Vẹn Vị Yêu Thương”, Đêm Hội Trăng Rằm là dịp để các thành viên cùng trao bánh Trung Thu và lồng đèn cho những hoàn cảnh còn khó khăn.",
        "Mỗi phần quà gợi lại một nét thân quen của tuổi thơ Việt Nam. Qua hoạt động thiện nguyện, các bạn cùng gìn giữ ý nghĩa của Tết Đoàn viên và gửi gắm sự quan tâm đến cộng đồng.",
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
    art: "tabling-2026",
    date: "2026",
    cover: {
      src: "/event-tabling-2026-cover.jpg",
      width: 900,
      height: 1200,
    },
    photos: [
      {
        src: "/event-tabling-2026-group.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Three people pose inside the VISA photo frame beside a purple canopy",
          vi: "Ba bạn tạo dáng trong khung ảnh VISA bên cạnh mái che màu tím",
        },
      },
      {
        src: "/event-tabling-2026-frame-booth.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Two people smile inside the VISA frame at the club booths",
          vi: "Hai bạn mỉm cười trong khung ảnh VISA tại khu gian hàng",
        },
      },
      {
        src: "/event-tabling-2026-frame-walkway.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Two visitors hold the VISA photo frame along the walkway",
          vi: "Hai bạn cầm khung ảnh VISA trên lối đi giữa các gian hàng",
        },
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
    art: "friendsgiving",
    detailArt: "potluck",
    date: "2026-11-25",
    photos: [
      {
        src: "/event-friendsgiving-2026-group.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Friendsgiving guests pose together beside the potluck table",
          vi: "Các bạn chụp ảnh chung bên bàn tiệc Friendsgiving",
        },
      },
      {
        src: "/event-friendsgiving-2026-gathering.jpg",
        width: 1200,
        height: 900,
        alt: {
          en: "Guests gather and chat before the Friendsgiving meal",
          vi: "Các bạn tụ họp và trò chuyện trước bữa tiệc Friendsgiving",
        },
      },
      {
        src: "/event-friendsgiving-2026-potluck-table.jpg",
        width: 900,
        height: 1200,
        alt: {
          en: "Shared dishes and plates set out for the Friendsgiving potluck",
          vi: "Các món ăn góp chung và đĩa được bày sẵn cho bữa tiệc Friendsgiving",
        },
      },
    ],
    en: {
      title: "VISA Friendsgiving 2026",
      meta: "November 25, 2026 · 6–9 PM",
      summary:
        "Everyone brought a dish. A shared Thanksgiving dinner turned into an evening of games and friendly competition.",
      paragraphs: [
        "For international students spending Thanksgiving far from home, Friendsgiving was a chance to sit down with friends outside the classroom. VISA UCR members brought food for a potluck and shared a meal together.",
        "After gathering around the table, members joined in games and competed for prizes. The evening gave students time to get to know one another and say what they were grateful for.",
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
        "Mỗi người mang một món ăn. Từ bữa tối mừng Lễ Tạ ơn, cả hội cùng bước vào những màn tranh tài vui nhộn.",
      paragraphs: [
        "Với những bạn du học sinh đón Lễ Tạ ơn xa nhà, Friendsgiving là dịp để ngồi lại cùng bạn bè ngoài giờ học. Các thành viên VISA UCR mang món ăn đến góp vào bàn tiệc và cùng nhau dùng bữa.",
        "Mọi người còn tham gia các trò chơi và thi đua giành phần thưởng. Giữa những tiếng cười, các bạn có thêm thời gian làm quen và chia sẻ những điều mình thấy biết ơn.",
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
];
