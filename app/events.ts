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
        "A seat at the Friendsgiving table was a chance to meet someone new.",
      paragraphs: [
        "Sharing a meal made introductions easy at VISA UCR’s Friendsgiving. Members brought dishes to share, from pizza to fried chicken. For anyone spending Thanksgiving far from home, there was a whole table of people to talk to.",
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
        "Ngồi vào bàn tiệc Friendsgiving là có dịp làm quen với bạn mới.",
      paragraphs: [
        "Ở buổi Friendsgiving của VISA UCR, cùng ăn một bữa là đã có chuyện để làm quen. Các thành viên mang món ăn đến góp chung, từ pizza đến gà rán. Với những bạn đón Lễ Tạ ơn xa nhà, quanh bàn lúc nào cũng có người để trò chuyện.",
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
      src: "/club-preview/tabling-900.webp",
      width: 900,
      height: 600,
      alt: { en: "Two students holding a handmade VISA frame in front of a purple canopy", vi: "Hai bạn cùng cầm khung ảnh VISA tự làm trước mái lều màu tím" },
      caption: { en: "A keepsake from the VISA table at UC Riverside", vi: "Một tấm hình kỷ niệm ở gian hàng VISA tại UC Riverside" },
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
      summary: "Students stopped by the VISA table to meet the Vietnamese student community at UCR.",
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
      summary: "Các bạn ghé gian hàng VISA để làm quen với cộng đồng sinh viên Việt tại UCR.",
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
      caption: "Volunteers and guests at the Mid-Autumn celebration in Ho Chi Minh City",
    },
    vi: {
      title: "Đêm Hội Trăng Rằm",
      meta: "15 tháng 9 năm 2026 · Thành phố Hồ Chí Minh",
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
      caption: "Tình nguyện viên và khách tham dự Đêm Hội Trăng Rằm tại Thành phố Hồ Chí Minh",
    },
  },
{
    art: "gathering",
    slug: "tet-with-the-consulate-2026",
    date: "2026",
    cover: {
      src: "/club-preview/gathering-900.webp",
      width: 900,
      height: 600,
      alt: {
        en: "Five guests at a red Mừng Xuân Quê Hương backdrop with flags",
        vi: "Năm người trước phông đỏ Mừng Xuân Quê Hương bên những lá cờ",
      },
      caption: {
        en: "Community archive · Mừng Xuân Quê Hương. The photo’s link to the Consulate event is unconfirmed.",
        vi: "Ảnh cộng đồng · Mừng Xuân Quê Hương. Chưa xác nhận ảnh được chụp tại buổi gặp mặt của Tổng Lãnh sự quán.",
      },
    },
    en: {
      title: "Tết with the Consulate",
      meta: "2026 · Year of the Horse",
      summary:
        "VISA UCR representatives joined Vietnamese community members from across California to welcome the Year of the Horse.",
      paragraphs: [
        "At the start of the Year of the Horse, VISA UCR representatives joined the New Year gathering hosted by the Consulate General of Vietnam in San Francisco. They heard from Consul General Hoàng Anh Tuấn and met members of Vietnamese communities across California.",
        "It was a chance to talk about studying abroad with people beyond campus and meet people from different Vietnamese communities across California.",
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
        "Các bạn có dịp kể chuyện du học và làm quen với bà con người Việt từ nhiều nơi ở California.",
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
    date: "2026",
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
      meta: "Lunar New Year 2026 · Irvine",
      summary:
        "Students and families came together in Irvine for a lion dance and a Lunar New Year meal.",
      paragraphs: [
        "Tết Về Nhà 6 brought the Vietnamese community together in Irvine for Lunar New Year. Guests caught up over food, watched a lion dance, and posed for a group photo that brought children and adults into the same frame.",
        "There was a little bit of Riverside in Irvine, too. The program included an introduction to VISAnet at UCR. For students away from home, the lion dance and a meal together made it feel like Tết.",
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
      meta: "Tết Nguyên đán 2026 · Irvine",
      summary:
        "Các bạn sinh viên và gia đình cùng xem múa lân và ăn bữa cơm ngày Tết tại Irvine.",
      paragraphs: [
        "Tết Về Nhà 6 là dịp để sinh viên, gia đình và cộng đồng người Việt sum họp tại Irvine. Mọi người trò chuyện bên bàn ăn, xem múa lân rồi cùng chụp ảnh, có cả người lớn lẫn trẻ nhỏ.",
        "Ngay giữa Irvine cũng có một chút Riverside, với phần giới thiệu VISAnet tại UCR. Với các bạn xa nhà, xem múa lân rồi ngồi ăn cùng nhau là thấy Tết về.",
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
      summary: "UCR welcomed a new group of future Highlanders in Vietnam.",
      paragraphs: [
        "At UCR’s welcome in Vietnam, admitted students had a chance to meet others making the same decision about Riverside. Students could browse UCR materials and get to know Scotty the Bear, the university’s mascot.",
        "One little detail tied the group together. Students held up signs that read “Future Highlanders,” the name for prospective members of the UCR community.",
      ],
      highlights: ["Admitted students", "Group portrait", "Highlander spirit"],
      alt: "Guests pose for a group photo beside large UCR letters at the 2026 celebration",
    },
    vi: {
      title: "Gặp mặt học sinh trúng tuyển UCR 2026",
      meta: "2026 · Việt Nam",
      summary: "UCR chào đón các bạn vừa trúng tuyển tại Việt Nam.",
      paragraphs: [
        "Tại buổi gặp mặt ở Việt Nam, các bạn vừa trúng tuyển có dịp làm quen với những người cũng đang cân nhắc đến Riverside. Các bạn có thể xem tài liệu về UCR và làm quen với gấu Scotty, linh vật của trường.",
        "Các bạn cùng giơ cao những tấm bảng “Future Highlanders”. Đó là cách UCR gọi những thành viên tương lai của cộng đồng Highlander.",
      ],
      highlights: ["Học sinh trúng tuyển", "Ảnh chụp chung", "Tinh thần Highlander"],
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
        caption: { en: "The UCR team introduction in Ho Chi Minh City", vi: "Phần giới thiệu đội ngũ UCR tại Thành phố Hồ Chí Minh" },
      },
    ],
    en: {
      title: "UCR Admitted Student Celebration 2025",
      meta: "2025 · Ho Chi Minh City",
      summary: "UCR welcomed admitted students at a 2025 gathering in Ho Chi Minh City.",
      paragraphs: [
        "In Ho Chi Minh City, UCR gave admitted students a chance to put faces to names. The campus presentation introduced the team, with a photo and role for each person on the “Our Team” slide.",
        "For students getting to know a university across the Pacific, the people behind the name were right there in the room. Guests gathered around tables and took photos together.",
      ],
      highlights: ["Admitted students", "Campus presentation", "UCR photo booth"],
      alt: "Five guests hold UCR signs in front of the 2025 celebration backdrop",
    },
    vi: {
      title: "Gặp mặt học sinh trúng tuyển UCR 2025",
      meta: "2025 · Thành phố Hồ Chí Minh",
      summary: "Buổi gặp mặt học sinh trúng tuyển UCR năm 2025 diễn ra tại Thành phố Hồ Chí Minh.",
      paragraphs: [
        "Tại Thành phố Hồ Chí Minh, các bạn vừa trúng tuyển được làm quen với đội ngũ của UCR. Trong phần giới thiệu về trường, slide “Our Team” có hình và vai trò của từng người.",
        "Ngôi trường bên kia Thái Bình Dương bỗng gần hơn khi các bạn có dịp gặp trực tiếp đại diện UCR. Mọi người ngồi quanh những chiếc bàn tròn và cùng chụp hình kỷ niệm.",
      ],
      highlights: ["Học sinh trúng tuyển", "Giới thiệu về trường", "Chụp ảnh cùng bảng UCR"],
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
        caption: { en: "A welcome for admitted students in Vietnam, 2024", vi: "Chào đón học sinh trúng tuyển UCR tại Việt Nam năm 2024" },
      },
    ],
    en: {
      title: "UCR Admitted Student Celebration 2024",
      meta: "2024 · Vietnam",
      summary: "UCR celebrated newly admitted students at its 2024 Vietnam gathering.",
      paragraphs: [
        "For students in Vietnam, UCR’s 2024 celebration was an opportunity to celebrate their admission with others who had heard the same good news.",
        "Guests gathered to hear a speaker, then made room for one another for a group photo. With UCR pennants and signs in hand, the celebration felt a little like a campus welcome in Vietnam.",
      ],
      highlights: ["Admitted students", "Guest remarks", "Group portrait"],
      alt: "Guests pose together in front of the blue UCR Admitted Student Celebration backdrop",
    },
    vi: {
      title: "Gặp mặt học sinh trúng tuyển UCR 2024",
      meta: "2024 · Việt Nam",
      summary: "UCR chúc mừng các bạn mới trúng tuyển tại buổi gặp gỡ ở Việt Nam năm 2024.",
      paragraphs: [
        "Trong buổi gặp mặt năm 2024 tại Việt Nam, các bạn có dịp chia sẻ niềm vui trúng tuyển với những người cũng vừa nhận được tin vui từ UCR.",
        "Sau phần chia sẻ của diễn giả, mọi người đứng sát lại để chụp hình chung. Những lá cờ và tấm bảng UCR khiến buổi đón mừng ngay ở Việt Nam mang chút không khí của trường.",
      ],
      highlights: ["Học sinh trúng tuyển", "Chia sẻ tại sự kiện", "Ảnh chụp chung"],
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
        "At the AAE Education Fair in Vietnam, students could go straight to the UC Riverside table and talk with a university representative.",
        "With so many schools to explore, it helped to have a place to pause. Visitors could look through UCR materials and ask their own questions one on one.",
      ],
      highlights: ["Education fair", "One-on-one conversations", "UC Riverside information"],
      alt: "A visitor in a pink hoodie talks with a UCR representative at the education fair",
    },
    vi: {
      title: "Triển lãm giáo dục AAE",
      meta: "Việt Nam · Triển lãm giáo dục",
      summary: "Khách tham dự gặp gỡ đại diện UCR tại triển lãm giáo dục AAE ở Việt Nam.",
      paragraphs: [
        "Tại triển lãm giáo dục AAE ở Việt Nam, các bạn có thể đến thẳng bàn của UC Riverside để trò chuyện với đại diện trường.",
        "Giữa nhiều gian hàng, bàn UCR là chỗ để các bạn dừng chân, xem tài liệu và hỏi riêng những điều mình đang quan tâm.",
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
        "UC Riverside brought its information table to Concordia International School Hanoi in Hanoi and Saigon South International School in Ho Chi Minh City.",
        "Students could pick up materials and talk with a UCR representative right at school. For anyone just starting to explore Riverside, that first conversation could happen close to home.",
      ],
      highlights: ["School visits", "Student conversations", "UCR information"],
      alt: "Visitors stop at a UCR information table at Concordia International School Hanoi",
    },
    vi: {
      title: "UCR thăm các trường tại Việt Nam",
      meta: "Việt Nam · Gặp gỡ học sinh",
      summary: "Đại diện UCR gặp gỡ học sinh tại các trường ở Hà Nội và Thành phố Hồ Chí Minh.",
      paragraphs: [
        "UC Riverside đến gặp học sinh Trường Quốc tế Concordia tại Hà Nội và Trường Quốc tế Nam Sài Gòn tại Thành phố Hồ Chí Minh.",
        "Các bạn có thể xem tài liệu và hỏi chuyện đại diện UCR ngay tại trường mình. Với những bạn mới tìm hiểu về Riverside, cuộc trò chuyện đầu tiên ấy diễn ra ngay gần nhà.",
      ],
      highlights: ["Thăm trường", "Trò chuyện với học sinh", "Thông tin về UCR"],
      alt: "Các bạn ghé bàn thông tin UCR tại Trường Quốc tế Concordia Hà Nội",
    },
  }
];
