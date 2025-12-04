// src/pages/ProductPage.tsx
import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { NativeSelect } from "@/components/ui/native-select";

const categoryFilters = ["적용유형", "착용방식", "Connectors", "오디오소스"];

// 더미데이터
// type Product = {
//   id: number
//   name: string
//   category: string
//   price: number
//   thumbnail: string
//   description: string
// }

// const MOCK_PRODUCTS: Product[] = Array.from({ length: 40 }).map((_, i) => ({
//   id: i + 1,
//   name: `상품 ${i + 1}`,
//   category: categoryFilters[(i % (categoryFilters.length - 1)) + 1],
//   price: 10000 + i * 500,
//   thumbnail: "https://via.placeholder.com/400x300?text=Product", // 나중에 교체
//   description: "이 상품에 대한 간단한 설명이 들어갑니다.",
// }))

// export default function ProductPage() {
//   const [selectedCategory, setSelectedCategory] = useState < string > "전체";
//   const [currentPage, setCurrentPage] = useState(1);
//   const [perPage, setPerPage] = useState(24);



  // 카테고리 필터 적용
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "전체") return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // 페이지네이션 계산
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(currentPage, totalPages);

  const pagedProducts = useMemo(() => {
    const start = (safePage - 1) * perPage;
    return filteredProducts.slice(start, start + perPage);
  }, [filteredProducts, perPage, safePage]);

  const mainProduct = pagedProducts[0] ?? filteredProducts[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16 pt-10">
        {/* 상단 헤더 */}
        <header className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">제품</h1>
            <p className="text-xs text-muted-foreground">
              총 {filteredProducts.length}개 상품
            </p>
          </div>
        </header>

        {/* 카테고리 필터 */}
        <section className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            필터
          </span>
          {categoryFilters.map((label) => {
            const active = selectedCategory === label;
            return (
              <button
                key={label}
                onClick={() => {
                  setCurrentPage(1);
                  setSelectedCategory(label);
                }}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs transition-colors",
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card/60 text-muted-foreground hover:bg-card"
                )}
              >
                {label}
              </button>
            );
          })}
        </section>

        {/* 상단 메인 영역 */}
        <section className="grid gap-4 lg:grid-cols-[2.1fr,1fr] items-stretch">
          {/* 왼쪽 메인 상품 카드 */}
          {mainProduct && (
            <div className="rounded-2xl border bg-card overflow-hidden">
              <div className="h-64 md:h-80 w-full overflow-hidden bg-muted">
                <img
                  src={mainProduct.thumbnail}
                  alt={mainProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-2 p-6">
                <p className="text-xs text-muted-foreground">
                  {mainProduct.category}
                </p>
                <h2 className="text-lg font-semibold">{mainProduct.name}</h2>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {mainProduct.description}
                </p>
                <p className="pt-2 text-base font-bold">
                  {mainProduct.price.toLocaleString()}원
                </p>
              </div>
            </div>
          )}

          {/* 오른쪽 정보 영역 */}
          <div className="flex h-full flex-col gap-4">
            {/* 요약 카드 */}
            <div className="flex-1 rounded-2xl border bg-card p-4">
              <h3 className="mb-3 text-sm font-semibold">요약 정보</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  현재 페이지: {safePage} / {totalPages}
                </li>
                <li>표시 상품 수: {pagedProducts.length}개</li>
                <li>선택 카테고리: {selectedCategory}</li>
              </ul>
            </div>

            {/* 안내 카드 */}
            <div className="flex-1 rounded-2xl border bg-card p-4">
              <h3 className="mb-3 text-sm font-semibold">정렬 / 안내</h3>
              <p className="text-xs text-muted-foreground">
                이 영역에는 나중에 정렬 옵션, 추천 태그, 간단한 가이드 텍스트
                등을 배치할 수 있어요.
              </p>
            </div>
          </div>
        </section>

        {/* 하단 그리드 카드들 */}
        <section className="space-y-3">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {pagedProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-2xl border bg-card p-3 flex flex-col"
              >
                <div className="mb-3 h-28 w-full overflow-hidden rounded-xl bg-muted">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1 text-xs">
                  <p className="text-muted-foreground">{product.category}</p>
                  <p className="text-sm font-semibold line-clamp-1">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>
                  <p className="pt-1 text-sm font-bold">
                    {product.price.toLocaleString()}원
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 페이지네이션 영역 */}
        <div className="product-pagination flex flex-col items-center gap-3 py-10">
          {/* 위: 현재 페이지 번호 */}
          <div className="flex items-center gap-3">
            <button
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="text-xs text-muted-foreground disabled:opacity-40"
            >
              이전
            </button>

            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-medium">
              {safePage}
            </button>

            <button
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="text-xs text-muted-foreground disabled:opacity-40"
            >
              다음
            </button>
          </div>

          {/* 아래: 페이지당 상품 수 */}
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="text-muted-foreground">페이지당 상품 수</span>
            <NativeSelect
              value={String(perPage)}
              onChange={(e) => {
                const value = Number(e.target.value);
                setPerPage(value);
                setCurrentPage(1);
              }}
              className="w-20 h-8 text-xs"
            >
              <option value="12">12</option>
              <option value="24">24</option>
              <option value="48">48</option>
            </NativeSelect>
          </div>
        </div>
      </div>
    </div>
  );
}
