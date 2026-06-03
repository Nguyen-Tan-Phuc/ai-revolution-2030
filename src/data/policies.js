import {
  Banknote,
  Bot,
  BrainCircuit,
  Building2,
  HandCoins,
  ShieldAlert,
} from 'lucide-react';

export const policies = [
  {
    id: 'robot-tax',
    title: 'Thuế Robot',
    icon: Banknote,
    summary: 'Đánh thuế lao động tự động và chuyển thặng dư AI vào ổn định xã hội.',
    effects: {
      productivity: -8,
      wealthGap: -10,
      happiness: 8,
      budget: 14,
      revolutionRisk: -5,
      aiControl: 2,
      surplusPeople: -4,
      alienation: -6,
      socialConsciousness: 6,
    },
    factionEffects: {
      workersUnion: 10,
      aiCorporations: -12,
      government: 5,
      publicMovement: 8,
    },
    news:
      'Biểu tình đòi Thuế Robot lan rộng sau làn sóng sa thải của AI. Chính phủ tuyên bố sẽ thu lại một phần thặng dư tự động hóa.',
    consequence:
      'Các tập đoàn giảm tốc một số kế hoạch tự động hóa, nhưng ngân sách tăng và người lao động bị thay thế cảm thấy được thừa nhận.',
    theory:
      'AI trở thành lực lượng sản xuất mới. Thuế robot đặt vấn đề với quyền sở hữu tư nhân thặng dư AI và làm dịu mâu thuẫn giữa chủ sở hữu AI với người mất việc.',
  },
  {
    id: 'ubi',
    title: 'Thu Nhập Cơ Bản Vô Điều Kiện',
    icon: HandCoins,
    summary: 'Bảo đảm mỗi công dân có thu nhập nền khi lao động trí óc biến mất.',
    effects: {
      productivity: 2,
      wealthGap: -6,
      happiness: 16,
      budget: -18,
      revolutionRisk: -12,
      aiControl: 1,
      surplusPeople: -8,
      alienation: -8,
      socialConsciousness: 4,
    },
    factionEffects: {
      workersUnion: 9,
      aiCorporations: -6,
      government: -4,
      publicMovement: 7,
    },
    news:
      'Bản tin xã hội ghi nhận người mất việc xếp hàng đăng ký UBI. Các đô thị hạ nhiệt, nhưng Bộ Tài chính cảnh báo áp lực ngân sách.',
    consequence:
      'Các hộ gia đình có thêm không gian để sống. Ngân khố chịu áp lực, nhưng bất ổn tại các siêu đô thị hạ nhiệt.',
    theory:
      'Khi sở hữu tư nhân AI loại người lao động khỏi quá trình sản xuất, thu nhập chia sẻ giúp phân phối lại một phần lợi ích của lực lượng sản xuất mới.',
  },
  {
    id: 'nationalize-ai',
    title: 'Quốc Hữu Hóa AI',
    icon: BrainCircuit,
    summary: 'Đưa mô hình AI chiến lược và hạ tầng tính toán vào sở hữu công.',
    effects: {
      productivity: -5,
      wealthGap: -14,
      happiness: 5,
      budget: -6,
      revolutionRisk: 8,
      aiControl: 18,
      surplusPeople: -3,
      alienation: -12,
      socialConsciousness: 10,
    },
    factionEffects: {
      workersUnion: 12,
      aiCorporations: -18,
      government: 4,
      publicMovement: 12,
    },
    news:
      'Các tập đoàn AI phản đối chính sách quốc hữu hóa, trong khi liên minh người lao động trí óc tuyên bố đây là bước đầu xã hội hóa trí tuệ máy.',
    consequence:
      'Thị trường hoảng loạn và giới tinh hoa phản kháng, nhưng nhà nước giành quyền kiểm soát trực tiếp các hệ thống đang định hình xã hội.',
    theory:
      'Cách mạng xã hội có thể xuất hiện khi quan hệ sản xuất cũ kìm hãm lực lượng sản xuất mới. Sở hữu công cố gắng tạo một hình thái xã hội xoay quanh lợi ích AI được chia sẻ.',
  },
  {
    id: 'corporate-freedom',
    title: 'Tự Do Cho Tập Đoàn',
    icon: Building2,
    summary: 'Cho phép công ty AI mở rộng gần như không bị điều tiết để đổi lấy tăng trưởng bùng nổ.',
    effects: {
      productivity: 18,
      wealthGap: 16,
      happiness: -10,
      budget: 8,
      revolutionRisk: 12,
      aiControl: -10,
      surplusPeople: 12,
      alienation: 14,
      socialConsciousness: 6,
    },
    factionEffects: {
      workersUnion: -14,
      aiCorporations: 18,
      government: 3,
      publicMovement: 9,
    },
    news:
      'Sàn chứng khoán lập kỷ lục khi chi phí sản xuất giảm gần bằng 0. Cùng lúc, nhóm người thừa thãi tổ chức tuần hành tại các trung tâm dữ liệu.',
    consequence:
      'Sản lượng tăng vọt và nhà đầu tư ăn mừng. Hàng triệu người cảm thấy khoảng cách giữa chủ sở hữu AI và phần còn lại rộng hơn.',
    theory:
      'Sở hữu tư nhân AI làm gay gắt mâu thuẫn giữa nhóm kiểm soát lực lượng sản xuất mới và nhóm có lao động bị thay thế.',
  },
  {
    id: 'repression',
    title: 'Trấn Áp',
    icon: ShieldAlert,
    summary: 'Triển khai giám sát, cảnh sát tự động và luật khẩn cấp để dập tắt bất ổn.',
    effects: {
      productivity: -2,
      wealthGap: 8,
      happiness: -18,
      budget: -8,
      revolutionRisk: -16,
      aiControl: 5,
      surplusPeople: 8,
      alienation: 16,
      socialConsciousness: -12,
    },
    factionEffects: {
      workersUnion: -16,
      aiCorporations: 8,
      government: -8,
      publicMovement: -10,
    },
    temporaryEffect: 'Nguy cơ cách mạng giảm tạm thời, nhưng nỗi khổ có thể quay lại như áp lực lịch sử.',
    news:
      'BẢN TIN KHẨN: cảnh sát tự động giải tán biểu tình của luật sư, kế toán, lập trình viên và nhà văn mất việc.',
    consequence:
      'Đường phố yên lặng dưới giám sát máy móc. Niềm tin sụp đổ và sự phẫn nộ chuyển vào các mạng lưới mã hóa.',
    theory:
      'Trấn áp có thể trì hoãn xung đột công khai, nhưng không giải quyết mâu thuẫn vật chất giữa chủ sở hữu AI và những người bị loại khỏi nền kinh tế mới.',
  },
  {
    id: 'public-good-ai',
    title: 'AI Vì Lợi Ích Công',
    icon: Bot,
    summary: 'Mở năng lực AI cho y tế, giáo dục, nhà ở, logistics công và quy hoạch xã hội.',
    effects: {
      productivity: 6,
      wealthGap: -12,
      happiness: 14,
      budget: -12,
      revolutionRisk: -8,
      aiControl: 12,
      surplusPeople: -10,
      alienation: -10,
      socialConsciousness: 8,
    },
    factionEffects: {
      workersUnion: 10,
      aiCorporations: -8,
      government: 7,
      publicMovement: 10,
    },
    news:
      'Các bệnh viện, trường học và trung tâm nhà ở công mở AI miễn phí. Nhiều người mất việc được kéo trở lại đời sống xã hội qua dịch vụ phổ quát.',
    consequence:
      'Dịch vụ công trở nên hiệu quả đáng kinh ngạc. Ngân sách bị kéo căng, nhưng công dân nhìn thấy một tương lai chung.',
    theory:
      'Một hình thái xã hội mới trở nên khả thi khi AI được tổ chức quanh lợi ích tập thể thay vì tích lũy tư nhân hẹp.',
  },
];

export const theoreticalFrame = [
  'AI là lực lượng sản xuất mới, có khả năng nhân lên sản lượng xã hội vượt khỏi hệ lao động cũ.',
  'Quan hệ sở hữu tư nhân đối với AI lõi tạo mâu thuẫn giữa sản xuất mang tính xã hội và kiểm soát mang tính tư nhân.',
  'Tha hóa xuất hiện khi con người tạo ra AI nhưng bị tách khỏi quyền kiểm soát thành quả lao động đó.',
  'Ý thức xã hội tăng lên khi quần chúng nhận ra bản chất của bất bình đẳng và mâu thuẫn sở hữu.',
  'Cách mạng xã hội xuất hiện khi quan hệ sản xuất cũ kìm hãm lực lượng sản xuất mới.',
  'Hình thái xã hội mới có thể chia sẻ lợi ích AI thông qua kiểm soát công, tái phân phối và dịch vụ phổ quát.',
];

export const statMeta = {
  productivity: {
    label: 'Năng Suất',
    description: 'Sản lượng quốc gia do AI thúc đẩy',
    color: 'cyan',
  },
  wealthGap: {
    label: 'Chênh Lệch Giàu Nghèo',
    description: 'Khoảng cách giữa chủ sở hữu AI và người bị thay thế',
    color: 'violet',
  },
  happiness: {
    label: 'Hạnh Phúc Xã Hội',
    description: 'Niềm tin, phẩm giá và ổn định đời sống',
    color: 'emerald',
  },
  budget: {
    label: 'Ngân Sách Chính Phủ',
    description: 'Năng lực tài khóa để hành động',
    color: 'amber',
  },
  revolutionRisk: {
    label: 'Nguy Cơ Cách Mạng',
    description: 'Áp lực đòi thay đổi hệ thống',
    color: 'rose',
  },
  aiControl: {
    label: 'Kiểm Soát AI',
    description: 'Mức độ xã hội kiểm soát các hệ thống AI lõi',
    color: 'sky',
  },
  surplusPeople: {
    label: 'Nhóm Người Thừa Thãi',
    description: 'Những người bị AI đẩy khỏi quá trình sản xuất cũ',
    color: 'pink',
  },
  alienation: {
    label: '🧠 Tha Hóa',
    description: 'Mức con người bị tách khỏi thành quả lao động AI của chính mình',
    color: 'indigo',
  },
  socialConsciousness: {
    label: 'Ý Thức Xã Hội',
    description: 'Mức xã hội nhận ra bất bình đẳng và mâu thuẫn sở hữu AI',
    color: 'lime',
  },
};

export const factionMeta = {
  workersUnion: {
    label: 'Workers Union',
    description: 'Liên minh người lao động trí óc và người bị AI thay thế',
    color: 'cyan',
  },
  aiCorporations: {
    label: 'AI Corporations',
    description: 'Các tập đoàn sở hữu mô hình lõi và trung tâm dữ liệu',
    color: 'violet',
  },
  government: {
    label: 'Government',
    description: 'Mức ổn định và chính danh của bộ máy nhà nước',
    color: 'amber',
  },
  publicMovement: {
    label: 'Public Movement',
    description: 'Sức mạnh quần chúng nhân dân trong cải cách hoặc cách mạng',
    color: 'rose',
  },
};
