import{Link}from'react-router-dom';
import{useStore}from'../context/StoreContext';
import{formatINR}from'../utils/currency';
export default function ProductCard({p}){
    const{addToCart,wishlist,toggleWish}=useStore();
    const saved=wishlist.some(x=>x.id===p.id);
    return (
    <article className="product">
        <div className="productimg">
            <Link to={'/product/'+p.id}>
            <img src={p.image} alt={p.title}/>
            </Link>
            <button className={'heart '+(saved?'saved':'')} onClick={()=>toggleWish(p)} aria-label="Toggle wishlist">{saved?'♥':'♡'}
                </button>
                </div>
                <div className="pinfo">
                    <small>
                        {p.category}
                        </small>
                        <Link className="ptitle" to={'/product/'+p.id}>{p.title}</Link>
                        <div className="pfoot">
                            <strong>{formatINR(p.price)}</strong>
                            <span>★ {p.rating?.rate??'—'}</span>
                            <button onClick={()=>addToCart(p)} aria-label="Add to cart">＋</button>
                            </div>
                            </div>
</article>
    );
}
