import ShopList from "@/features/shops/ShopList";

export default function ShopsPage() {
  return (
    <main style={{ padding: "24px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px" }}>
        <h1>Магазины</h1>
        <ShopList />
      </div>
    </main>
  );
}
