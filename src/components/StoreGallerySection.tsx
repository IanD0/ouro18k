import React from "react";
import ScrollExpand from "./ScrollExpand";

const StoreGallerySection = () => {
  return (
    <ScrollExpand
      id="loja"
      src="/loja/interior-03.jpg"
      alt="Mesas de atendimento e vitrines da OURO 18K BAHIA"
      title="Conheça a nossa loja"
      scrollHint="Role para ampliar"
      useWindowScroll
      startWidth={42}
      startHeight={58}
      startRadius={24}
      endRadius={0}
      mediaZoom={1.35}
      scrollDistance={1.2}
      holdDistance={0.35}
      smoothing={0.1}
      overlayScrim={0.55}
      enabled
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#e6c969]">OURO18K BAHIA</p>
      <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-5xl">Um espaço reservado para avaliar suas peças</h2>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-lg">
        Você acompanha a análise e recebe a proposta antes de decidir.
      </p>
    </ScrollExpand>
  );
};

export default StoreGallerySection;
