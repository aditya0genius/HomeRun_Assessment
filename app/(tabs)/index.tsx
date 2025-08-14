import { MaterialIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const CTA_COLOR = "#328616";
const MAX_QTY = 20;

type Product = {
  id: string;
  name: string;
  price: number;
  mrp: number;
  discount: string;
  img: string;
  qty: number;
};

const initialProducts: Omit<Product, "qty">[] = [
  { id: "cement-1", name: "UltraCem 53 Grade", price: 360, mrp: 400, discount: "10%", img: "https://media.istockphoto.com/id/1448349078/photo/cement-bags-o-sacks-isolated-on-white.jpg?s=2048x2048&w=is&k=20&c=8vITvhRRGTA4nEvIvtnEmY2iBvA1mx01IkXHKHtUsI8=" },
  { id: "cement-2", name: "JK Laxmi Cement", price: 345, mrp: 395, discount: "12%", img: "https://media.istockphoto.com/id/1448349078/photo/cement-bags-o-sacks-isolated-on-white.jpg?s=2048x2048&w=is&k=20&c=8vITvhRRGTA4nEvIvtnEmY2iBvA1mx01IkXHKHtUsI8=" },
  { id: "cement-3", name: "Bangur Cement", price: 390, mrp: 440, discount: "11%", img: "https://media.istockphoto.com/id/1448349078/photo/cement-bags-o-sacks-isolated-on-white.jpg?s=2048x2048&w=is&k=20&c=8vITvhRRGTA4nEvIvtnEmY2iBvA1mx01IkXHKHtUsI8=" },
  { id: "cement-4", name: "EcoCem Green", price: 330, mrp: 380, discount: "13%", img: "https://media.istockphoto.com/id/1448349078/photo/cement-bags-o-sacks-isolated-on-white.jpg?s=2048x2048&w=is&k=20&c=8vITvhRRGTA4nEvIvtnEmY2iBvA1mx01IkXHKHtUsI8=" },
  { id: "cement-5", name: "BuildPro Classic", price: 350, mrp: 385, discount: "9%", img: "https://media.istockphoto.com/id/1448349078/photo/cement-bags-o-sacks-isolated-on-white.jpg?s=2048x2048&w=is&k=20&c=8vITvhRRGTA4nEvIvtnEmY2iBvA1mx01IkXHKHtUsI8=" }
];

export default function HomeRunProductListing() {
  const [products, setProducts] = useState<Product[]>(initialProducts.map((p) => ({ ...p, qty: 0 })));
  const [showError, setShowError] = useState(false);

  const cartCount = useMemo(() => products.reduce((sum, p) => sum + p.qty, 0), [products]);

  const setProductQuantity = (productId: string, quantity: number) => {
    const otherQty = products.reduce((sum, p) => p.id === productId ? sum : sum + p.qty, 0);
    const newTotal = otherQty + Math.max(0, quantity);
    if (newTotal > MAX_QTY) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, qty: Math.max(0, quantity) } : p
      )
    );
  };

  const addToCart = (id: string) => setProductQuantity(id, 1);
  const increaseQuantity = (id: string, step = 1) => {
    const currentQty = products.find(p => p.id === id)!.qty;
    setProductQuantity(id, currentQty + step);
  };
  const decreaseQuantity = (id: string, step = 1) => {
    const currentQty = products.find(p => p.id === id)!.qty;
    setProductQuantity(id, currentQty - step);
  };


  return (
    <ScrollView style={{ backgroundColor: '#708090', padding: 16 }}>
      <Header cartCount={cartCount} />
      {showError && (
        <Text style={{ color: 'red', marginBottom: 10, fontWeight: 'bold' }}>
          Maximum 20 allowed per order. Please place another order if required.
        </Text>
      )}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAdd={() => addToCart(product.id)}
            onInc={() => increaseQuantity(product.id)}
            onDec={() => decreaseQuantity(product.id)}
            onInc5={() => increaseQuantity(product.id, 5)}
            onDec5={() => decreaseQuantity(product.id, 5)}
            disableInc={cartCount >= MAX_QTY}
          />
        ))}
      </View>
    </ScrollView>
  );
}

type HeaderProps = { cartCount: number };
function Header({ cartCount }: HeaderProps) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, backgroundColor: '#FFA500', padding: 12, borderRadius: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#fff' }}>Cement Store</Text>
      <View style={{ position: 'relative' }}>
        <MaterialIcons name="shopping-cart" size={28} color="#fff" />
        {cartCount > 0 && (
          <View style={{ backgroundColor: CTA_COLOR, position: 'absolute', top: -8, right: -8, borderRadius: 999, width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 12 }}>{cartCount}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

type ProductCardProps = {
  product: Product;
  onAdd: () => void;
  onInc: () => void;
  onDec: () => void;
  onInc5: () => void;
  onDec5: () => void;
  disableInc: boolean;
};
function ProductCard({ product, onAdd, onInc, onDec, onInc5, onDec5, disableInc }: ProductCardProps) {
  const { img, name, price, mrp, discount, qty } = product;
  const isActive = qty > 0;
  const isMax = disableInc || qty >= MAX_QTY;

  return (
    <View style={{ backgroundColor: '#fff', borderRadius: 8, padding: 12, marginBottom: 16, width: '48%' }}>
      <Image source={{ uri: img }} style={{ height: 120, borderRadius: 8, marginBottom: 8 }} />
      <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{name}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>₹{price}</Text>
        <Text style={{ textDecorationLine: 'line-through', color: '#9ca3af', marginLeft: 6 }}>₹{mrp}</Text>
        <Text style={{ color: 'green', marginLeft: 6 }}>{discount} off</Text>
      </View>
      {!isActive ? (
        <TouchableOpacity onPress={onAdd} disabled={disableInc} style={{ backgroundColor: CTA_COLOR, padding: 8, borderRadius: 4, marginTop: 8, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', opacity: disableInc ? 0.4 : 1 }}>
          <MaterialIcons name="shopping-cart" size={16} color="#fff" />
          <Text style={{ color: '#fff', marginLeft: 4 }}>Add</Text>
        </TouchableOpacity>
      ) : (
        <QuantityControls qty={qty} isMax={isMax} onDec={onDec} onInc={onInc} onDec5={onDec5} onInc5={onInc5} />
      )}
    </View>
  );
}

type QuantityControlsProps = {
  qty: number;
  isMax: boolean;
  onDec: () => void;
  onInc: () => void;
  onDec5: () => void;
  onInc5: () => void;
};
function QuantityControls({ qty, isMax, onDec, onInc, onDec5, onInc5 }: QuantityControlsProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
      <IconButton name="fast-rewind" disabled={qty <= 0} onPress={onDec5} />
      <IconButton name="remove" disabled={qty <= 0} onPress={onDec} />
      <Text style={{ marginHorizontal: 8, fontSize: 16 }}>{qty}</Text>
      <IconButton name="add" disabled={isMax} onPress={onInc} />
      <IconButton name="fast-forward" disabled={isMax} onPress={onInc5} />
    </View>
  );
}

type IconButtonProps = {
  name: keyof typeof MaterialIcons.glyphMap;
  disabled: boolean;
  onPress: () => void;
};
function IconButton({ name, disabled, onPress }: IconButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} style={{ opacity: disabled ? 0.4 : 1, padding: 4 }}>
      <MaterialIcons name={name} size={20} color="#000" />
    </TouchableOpacity>
  );
}