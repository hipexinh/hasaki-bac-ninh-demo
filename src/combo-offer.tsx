import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { money, skinLabels, skinTypes, type SkinType, type Sku } from '../shared/catalog';
import { comboTotal, suggestCombo } from '../shared/combos';
import { ProductPhoto } from './product-photo';
import { useShop } from './session';
import { getState } from './data';

export function ComboOffer({ anchor }: { anchor: Sku }) {
  const { view } = useShop();
  return <ComboOptions key={`${anchor.productId}:${view.profile?.id}:${view.profile?.skinType}`}
    anchor={anchor} initialSkin={view.profile?.skinType ?? 'oily'} />;
}

function ComboOptions({ anchor, initialSkin }: { anchor: Sku; initialSkin: SkinType }) {
  const { view } = useShop();
  const [skin, setSkin] = useState(initialSkin);
  const [draft, setDraft] = useState('');
  const [budget, setBudget] = useState<number>();
  const tabsId = useId();
  const offer = suggestCombo(view.combos, view.products, view.skus, view.comboRankIds, anchor, view.cart, skin, budget);
  if (!offer) return null;
  return (
    <section className="plain section-space combo-offer" aria-label="Gợi ý mua theo chu trình">
      <div className="combo-heading">
        <Layers size={22} aria-hidden="true" />
        <div><h2>{offer.combo.name}</h2><p>Gợi ý mua theo loại da</p></div>
        <span className="combo-badge">Giảm {offer.combo.percent}% khi đủ bộ</span>
      </div>
      <div className="combo-skin-tabs" role="tablist" aria-label="Loại da cho combo">
        {skinTypes.map((type, index) => (
          <button type="button" key={type} id={`${tabsId}-${type}`} role="tab" aria-selected={type === skin}
            aria-controls={`${tabsId}-result`} tabIndex={type === skin ? 0 : -1} onClick={() => setSkin(type)}
            onKeyDown={(event) => {
              const last = skinTypes.length - 1;
              const positions: Record<string, number> = {
                ArrowLeft: (index + last) % skinTypes.length, ArrowRight: (index + 1) % skinTypes.length,
                Home: 0, End: last,
              };
              if (!Object.hasOwn(positions, event.key)) return;
              event.preventDefault();
              const next = skinTypes[positions[event.key]];
              setSkin(next);
              document.getElementById(`${tabsId}-${next}`)?.focus();
            }}>
            {skinLabels[type]}
          </button>
        ))}
      </div>
      <form className="combo-budget" onSubmit={(event) => {
        event.preventDefault();
        setBudget(draft ? Number(draft) : undefined);
      }}>
        <label>Ngân sách tối đa (₫)
          <input type="number" inputMode="numeric" min="1" max="300000000" step="1"
            placeholder="Ví dụ 500.000" value={draft} onChange={(event) => setDraft(event.target.value)} />
        </label>
        <button className="button outline small">Áp ngân sách</button>
        {budget !== undefined && (
          <button className="text" type="button" onClick={() => { setDraft(''); setBudget(undefined); }}>Bỏ giới hạn</button>
        )}
        {budget !== undefined && <small>Đang áp dụng {money(budget)} sau giảm combo, trước phí giao.</small>}
      </form>
      <div role="tabpanel" id={`${tabsId}-result`} aria-labelledby={`${tabsId}-${skin}`}>
        {offer.kind === 'available' ? (
          <ComboSelection key={`${skin}:${anchor.id}:${offer.combo.id}`} offer={offer} anchor={anchor} skin={skin} />
        ) : (
          <div className="combo-empty" role="status">
            {offer.kind === 'overBudget' ? (
              <p>Chưa có combo trong ngân sách. Giá thấp nhất là <strong>{money(offer.minimum)}</strong>.</p>
            ) : (
              <p>Chưa có đủ hàng phù hợp ở bước <strong>{offer.steps.join(', ')}</strong>.</p>
            )}
            <Link to={`/san-pham?loai-da=${skin}&con=1`}>Xem sản phẩm còn hàng cho {skinLabels[skin].toLowerCase()}</Link>
          </div>
        )}
      </div>
    </section>
  );
}

function ComboSelection({ offer, anchor, skin }: {
  offer: Extract<ReturnType<typeof suggestCombo>, { kind: 'available' }>; anchor: Sku; skin: SkinType;
}) {
  const { busy, dispatch, replace } = useShop();
  const [excluded, setExcluded] = useState<number[]>([]);
  const { combo, items } = offer;
  const selected = items.filter((_, index) => !excluded.includes(index));
  const subtotal = selected.reduce((sum, item) => sum + item.sku.price, 0);
  const total = selected.length === items.length ? comboTotal(subtotal, combo.percent) : subtotal;
  const discount = subtotal - total;
  async function addSelected() {
    const result = await dispatch({
      type: 'cartCombo', id: combo.id, skuIds: selected.map((item) => item.sku.id),
    }, `Đã thêm ${selected.length} món vào giỏ hàng.`);
    if (!result) await replace(getState);
  }
  return (
      <div className="combo-layout">
        <div className="combo-items">
          {items.map(({ product, sku, step }, index) => (
            <article className="combo-item" key={sku.id} data-sku={sku.id}>
              <div className="combo-step"><span>{step}</span>
                {sku.id !== anchor.id && <input type="checkbox" aria-label={`Chọn ${step.toLowerCase()}`}
                  checked={!excluded.includes(index)} disabled={busy} onChange={(event) => {
                    setExcluded(event.currentTarget.checked ? excluded.filter((entry) => entry !== index) : [...excluded, index]);
                  }} />}
              </div>
              <Link to={`/san-pham/${product.id}`}>
                <ProductPhoto product={product} alt="" width="120" height="120" />
                <strong>{product.name}</strong>
              </Link>
              <small>{sku.name}</small>
              <b>{money(sku.price)}</b>
              <small className="combo-reason">{sku.id === anchor.id ? 'Biến thể bạn đang xem' : `Phù hợp ${skinLabels[skin].toLowerCase()}`}</small>
            </article>
          ))}
        </div>
        <div className="combo-summary">
          <span>{selected.length} món đã chọn</span>
          <div className="combo-total">
            <strong>{money(total)}</strong>
            {discount > 0 && <del>{money(subtotal)}</del>}
          </div>
          {discount > 0 && <small>Tiết kiệm {money(discount)}</small>}
          <button className="button orange" disabled={busy} onClick={() => void addSelected()}>
            Thêm {selected.length} món vào giỏ
          </button>
          <Link to="/gio-hang">Xem giỏ hàng</Link>
        </div>
      </div>
  );
}
