import React from 'react';
import CardIllustration from './CardIllustration';
import { CardType } from '../../types';


export const CARD_META: Record<string, { label: string; tone: string }> = {
  EXPLODING_KITTEN: { label: 'Mèo Nổ', tone: 'danger' },
  DEFUSE: { label: 'Gỡ Bom', tone: 'safe' },
  SKIP: { label: 'Qua Lượt', tone: 'sky' },
  ATTACK: { label: 'Tấn Công', tone: 'danger' },
  FAVOR: { label: 'Xin Bài', tone: 'gold' },
  SHUFFLE: { label: 'Xáo Bài', tone: 'mint' },
  SEE_THE_FUTURE: { label: 'Xem Tương Lai', tone: 'violet' },
  NOPE: { label: 'Phủ Nhận (Nope)', tone: 'ink' },
  REVERSE: { label: 'Đảo Lượt', tone: 'violet' },
  TACOCAT: { label: 'Mèo Tacocat', tone: 'rose' },
  BEARD_CAT: { label: 'Mèo Râu', tone: 'teal' },
  CATTERMELON: { label: 'Mèo Dưa Hấu', tone: 'melon' },
  HAIRY_POTATO_CAT: { label: 'Mèo Khoai Tây', tone: 'earth' },
};

export function describeCardUsage(type: string): string {
  switch (type) {
    case 'EXPLODING_KITTEN':
      return 'Bị loại ngay lập tức trừ khi có lá GỠ BOM.';
    case 'DEFUSE':
      return 'Gỡ Mèo Nổ và đặt lại nó vào chồng bài theo ý muốn.';
    case 'SKIP':
      return 'Kết thúc lượt chơi hiện tại mà không phải rút bài.';
    case 'ATTACK':
      return 'Kết thúc lượt chơi, buộc người tiếp theo đi 2 lượt.';
    case 'FAVOR':
      return 'Chọn 1 người chơi và buộc họ đưa cho bạn 1 lá bài.';
    case 'SHUFFLE':
      return 'Xáo trộn ngẫu nhiên chồng bài rút.';
    case 'SEE_THE_FUTURE':
      return 'Xem lén 3 lá bài đầu tiên của chồng bài rút.';
    case 'NOPE':
      return 'Hủy bỏ tác dụng của 1 lá bài vừa đánh (trừ Mèo Nổ/Gỡ Bom).';
    case 'REVERSE':
      return 'Đảo ngược chiều chơi và kết thúc lượt chơi hiện tại không cần rút bài.';
    case 'TACOCAT':
    case 'BEARD_CAT':
    case 'CATTERMELON':
    case 'HAIRY_POTATO_CAT':
      return 'Đánh cặp 2 lá giống nhau để trộm ngẫu nhiên 1 lá từ người khác.';
    default:
      return 'Lá bài chức năng.';
  }
}

interface CardTileProps {
  card: CardType;
  compact?: boolean;
}

export default function CardTile({ card, compact = false }: CardTileProps) {
  const meta = CARD_META[card.type] ?? { label: card.type, tone: 'ink' };
  return (
    <article className={`cardTile ${meta.tone} ${compact ? 'compact' : ''}`}>
      {!compact ? (
        <>
          <div className="cardHeader">
            <strong>{meta.label}</strong>
          </div>
          <div className="cardBody">
            <CardIllustration type={card.type} />
          </div>
          <span className="cardDesc">{describeCardUsage(card.type)}</span>
        </>
      ) : (
        <>
          <div className="compactIllustration">
            <CardIllustration type={card.type} />
          </div>
          <strong>{meta.label}</strong>
        </>
      )}
    </article>
  );
}
