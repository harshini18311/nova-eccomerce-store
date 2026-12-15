import {createContext,useContext,useEffect,useMemo,useState} from 'react';
const StoreContext=createContext(null);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export function StoreProvider({children}){
 const [cart,setCart]=useState(()=>read('nova_cart',[]));
 const [wishlist,setWishlist]=useState(()=>read('nova_wishlist',[]));
 const [dark,setDark]=useState(()=>read('nova_dark',false));
 useEffect(()=>localStorage.setItem('nova_cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('nova_wishlist',JSON.stringify(wishlist)),[wishlist]);
 useEffect(()=>localStorage.setItem('nova_dark',JSON.stringify(dark)),[dark]);
 const addToCart=p=>setCart(old=>old.some(x=>x.id===p.id)?old.map(x=>x.id===p.id?{...x,quantity:x.quantity+1}:x):[...old,{...p,quantity:1}]);
 const increase=id=>setCart(old=>old.map(x=>x.id===id?{...x,quantity:x.quantity+1}:x));
 const decrease=id=>setCart(old=>old.map(x=>x.id===id?{...x,quantity:x.quantity-1}:x).filter(x=>x.quantity>0));
 const remove=id=>setCart(old=>old.filter(x=>x.id!==id));
 const toggleWish=p=>setWishlist(old=>old.some(x=>x.id===p.id)?old.filter(x=>x.id!==p.id):[...old,p]);
 const count=cart.reduce((s,x)=>s+x.quantity,0),total=cart.reduce((s,x)=>s+x.price*x.quantity,0);
 const value=useMemo(()=>({cart,wishlist,dark,setDark,addToCart,increase,decrease,remove,toggleWish,count,total}),[cart,wishlist,dark,count,total]);
 return <StoreContext.Provider value={value}><div className={dark?'app dark':'app'}>{children}</div></StoreContext.Provider>;
}
export const useStore=()=>{const c=useContext(StoreContext);if(!c)throw Error('useStore must be inside StoreProvider');return c};
