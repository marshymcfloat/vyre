"use client";
import {
  useScroll,
  useTransform,
  motion,
  useSpring,
  AnimatePresence,
  Variants,
} from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";
import GlassCard from "@/components/GlassCard";
import ImageBox from "@/components/ImageBox";
import { Plus, Minus } from "lucide-react";
import NavBar from "@/components/NavBar";
import CartFloat from "@/components/CartFloat";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/components/ReduxProvider";
import { cartSliceACtion } from "@/slice/cartSlice";
import { useMediaQuery } from "./hooks/useMediaQuery";

const productsArray = [
  {
    title: "Tropical Charge",
    id: 1,
    images: [
      { alt: "tropical charge front side", src: "/vyre.png" },
      { alt: "tropical charge right side", src: "/vyre-right.png" },
      { alt: "tropical charge rear side", src: "/vyre-back.png" },
    ],
    background: "/VYRE_BG.png",
    description:
      "is your all-in-one tropical escape and performance booster, packed into a sleek matte teal can. Infused with the refreshing fusion of pineapple, mango, and coconut, it's designed to deliver a clean surge of energy while fueling your muscles with high-quality protein...",
    assets: ["bgleaves.png", "palmtree.png", "/foregroundleaf1.png"],
  },
  {
    title: "Berry Voltage",
    id: 2,
    images: [
      { alt: "berry voltage front side", src: "/berryVoltageNoBG.png" },
      { alt: "berry voltage right side", src: "/berryVoltageRightNoBG.png" },
      { alt: "berry voltage rear side", src: "/berryVoltageRearNoBg.png" },
    ],
    background: "/berryVoltage_BG.png",
    description:
      "is your electrifying berry blast packed with performance-enhancing ingredients. Featuring a mix of strawberry, blueberry, and acai, this vibrant purple can delivers a powerful energy boost while supporting muscle recovery with premium protein...",
    assets: ["bgleaves.png", "palmtree.png", "/foregroundleaf1.png"],
  },
  {
    id: 3,
    title: "Lime Ice",
    images: [
      { alt: "Lime ice front side", src: "/limeIce_NoBG.png" },
      { alt: "Lime ice right side", src: "/limeIce_Right_NoBG.png" },
      { alt: "Lime ice rear side", src: "/limeIce_Rear_NoBG.png" },
    ],
    background: "/limeIce_BG.png",
    assets: ["bgleaves.png", "palmtree.png", "/foregroundleaf1.png"],
    description:
      "VYRE: Lime Ice is your midday reset in a can — a clean, crisp fusion of hydration and performance. Infused with the cool refreshment of lime, mint, and cucumber, Lime Ice delivers a chill surge of clean energy while supporting muscle recovery and skin health. Its frosted white can reflects the purity inside: no sugar, no clutter — just a powerful blend of 18g of whey isolate, 2g of collagen, and 125mg of green tea-sourced caffeine. Designed with a sharp zigzag ice fracture pattern, this drink isn't just cold — it's cutting through fatigue with every sip. Ideal for clean-living consumers and focused movers who want to stay sharp, hydrated, and ready to rise.",
  },
];

type Product = (typeof productsArray)[0];

export default function HomePage() {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);
  const isLg = useMediaQuery("(min-width: 1024px)");

  const [selectedProduct, setSelectedProduct] = useState(productsArray[0]);
  const [selectedImage, setSelectedImage] = useState(
    productsArray[0].images[0]
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const scrollContainerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  const handleProductChange = async (product: Product | undefined) => {
    if (!product || isTransitioning || product.id === selectedProduct.id)
      return;

    setIsTransitioning(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    setSelectedProduct(product);
    setSelectedImage(product.images[0]);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsTransitioning(false);

    if (
      typeof window !== "undefined" &&
      window.scrollY < window.innerHeight * 0.5
    ) {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Animation logic
  const clipPath = useTransform(
    smoothProgress,
    [0, 0.3],
    ["inset(38vh 10vw round 1.5rem)", "inset(0vh 0vw round 0px)"]
  );
  const bgScale = useTransform(smoothProgress, [0, 1], [1.5, 1]);
  const logoOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const logoY = useTransform(smoothProgress, [0, 0.2], ["0%", "-100%"]);
  const productSceneOpacity = useTransform(
    smoothProgress,
    [0.25, 0.35],
    [0, 1]
  );
  const canY = useTransform(
    smoothProgress,
    [0.3, 0.6],
    ["120%", isLg ? "25%" : "15%"]
  );
  const canScale = useTransform(smoothProgress, [0.3, 0.6], [0.5, 1]);
  const canRotateX = useTransform(smoothProgress, [0.3, 0.6], [25, 0]);
  const canRotateZ = useTransform(smoothProgress, [0.3, 0.6], [-10, 0]);
  const rightUIOpacity = useTransform(smoothProgress, [0.55, 0.75], [0, 1]);
  const rightUIMovement = useTransform(
    smoothProgress,
    [0.55, 0.75],
    ["100%", "0%"]
  );
  const palmTreeOpacity = useTransform(smoothProgress, [0.5, 0.7], [0, 1]);
  const palmTreeX = useTransform(smoothProgress, [0.5, 0.9], ["100%", "0%"]);
  const lightOpacity = useTransform(smoothProgress, [0.3, 0.6], [0, 1]);
  const foregroundLeaf = useTransform(
    smoothProgress,
    [0.8, 0.9],
    ["100%", "0%"]
  );
  const textY = useTransform(smoothProgress, [0.4, 0.6], ["50%", "0%"]);

  const carouselVariants: Variants = {
    center: {
      x: "-50%",
      y: "-50%",
      scale: 1,
      zIndex: 5,
      filter: "brightness(100%) blur(0px)",
      opacity: 1,
    },
    left: {
      x: "-120%",
      y: "-50%",
      scale: 0.7,
      zIndex: 4,
      filter: "brightness(40%) blur(4px)",
      opacity: 1,
    },
    right: {
      x: "20%",
      y: "-50%",
      scale: 0.7,
      zIndex: 4,
      filter: "brightness(50%) blur(4px)",
      opacity: 1,
    },
    hiddenLeft: { x: "-200%", scale: 0.5, opacity: 0, zIndex: 1 },
    hiddenRight: { x: "100%", scale: 0.5, opacity: 0, zIndex: 1 },
  };
  const contentVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };
  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
    exit: { opacity: 0, y: -30 },
  };
  const backgroundVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } },
    exit: { opacity: 0 },
  };

  return (
    <main className="bg-[#123636]">
      <section ref={scrollContainerRef} className="h-[300vh] relative">
        <div
          className="sticky top-0 h-screen w-screen overflow-hidden"
          style={{ perspective: "1500px" }}
        >
          <motion.div
            className="relative h-screen w-screen"
            style={{ clipPath }}
          >
            <div
              className="relative h-full w-full"
              style={{ transformStyle: "preserve-3d" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`bg-${selectedProduct.id}`}
                  className="fixed inset-0"
                  style={{ scale: bgScale, transform: "translateZ(-200px)" }}
                  variants={backgroundVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <Image
                    src={selectedProduct.background}
                    fill
                    style={{ objectFit: "cover" }}
                    alt={`${selectedProduct.title} background`}
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              <motion.div
                className="fixed inset-0"
                style={{
                  opacity: lightOpacity,
                  background:
                    "radial-gradient(circle at 50% 70%, rgba(176, 218, 153, 0.25) 0%, rgba(176, 218, 153, 0) 50%)",
                  transform: "translateZ(-100px)",
                }}
              />
              <NavBar />
              <CartFloat />

              <motion.div
                className="fixed h-[300px] w-[300px] md:h-[600px] md:w-[600px] -translate-x-1/2 -translate-y-1/2 origin-bottom left-1/2 top-1/2"
                style={{
                  opacity: useTransform(smoothProgress, [0.2, 0.35], [0, 1]),
                  y: useTransform(smoothProgress, [0.2, 0.6], ["50px", "0px"]),
                  filter: useTransform(
                    smoothProgress,
                    [0.2, 0.5],
                    ["blur(12px)", "blur(3px)"]
                  ),
                  transform: "translateZ(-50px)",
                }}
              >
                <motion.div
                  className="w-full h-full"
                  animate={{ rotate: [0, -2, 2, 0] }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src="/bgleaves.png"
                    fill
                    alt="background leaves"
                    className="mix-blend-overlay opacity-50"
                  />
                </motion.div>
              </motion.div>

              <motion.div
                style={{
                  opacity: logoOpacity,
                  y: logoY,
                  transform: "translateZ(0px)",
                }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-center"
              >
                <h1 className="uppercase text-white text-[clamp(48px,10vw,98px)] font-gothic font-bold text-center tracking-[clamp(10px,3vw,50px)]">
                  Vyre
                </h1>
                <p className="uppercase font-gothic text-white font-medium tracking-[5px] md:tracking-[10px]">
                  fuel the rise
                </p>
              </motion.div>

              <motion.div
                style={{ opacity: productSceneOpacity }}
                className="absolute inset-0 z-20"
              >
                <div className="absolute top-1/2 left-1/2 italic -translate-x-1/2 -translate-y-1/2 text-center text-white/40 text-[clamp(60px,13vw,180px)] font-montserrat tracking-[clamp(10px,3vw,30px)] z-30 leading-none">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`title-${selectedProduct.id}`}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      style={{ y: textY }}
                    >
                      {selectedProduct.title.split(" ").map((word, i) => (
                        <motion.h2
                          key={word}
                          custom={i}
                          variants={titleVariants}
                          style={{
                            textShadow: "0px 2px 10px rgba(0,0,0,0.3)",
                            display: "block",
                          }}
                        >
                          {word.toUpperCase()}
                        </motion.h2>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <motion.div
                  className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 z-40"
                  style={{
                    y: canY,
                    scale: canScale,
                    rotateX: canRotateX,
                    rotateZ: canRotateZ,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {productsArray.map((product, index) => {
                    const selectedIndex = productsArray.findIndex(
                      (p) => p.id === selectedProduct.id
                    );
                    const totalItems = productsArray.length;
                    let variantName: keyof typeof carouselVariants =
                      "hiddenLeft";
                    const leftIndex =
                      (selectedIndex - 1 + totalItems) % totalItems;
                    const rightIndex = (selectedIndex + 1) % totalItems;

                    if (index === selectedIndex) variantName = "center";
                    else if (index === leftIndex) variantName = "left";
                    else if (index === rightIndex) variantName = "right";
                    else if (index < selectedIndex) variantName = "hiddenLeft";
                    else variantName = "hiddenRight";

                    return (
                      <motion.div
                        key={product.id}
                        variants={carouselVariants}
                        initial="center"
                        animate={variantName}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 30,
                        }}
                        className="absolute top-1/2 left-1/2 cursor-pointer"
                        onClick={() => handleProductChange(product)}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        <AnimatePresence mode="popLayout">
                          {variantName === "center" && (
                            <motion.div
                              className="relative h-[50vh] w-[60vw] max-w-[280px] md:h-[60vh] md:max-w-[300px] lg:h-[70vh] lg:max-w-[350px]"
                              key={selectedImage.src}
                              initial={{ opacity: 0, rotateY: 120, scale: 0.8 }}
                              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                              exit={{ opacity: 0, rotateY: -120, scale: 0.8 }}
                              transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 20,
                              }}
                            >
                              <Image
                                src={selectedImage.src}
                                alt={selectedImage.alt}
                                fill
                                className="object-contain drop-shadow-[0_0_35px_rgba(227,255,135,0.45)]"
                                priority
                              />
                            </motion.div>
                          )}
                          {variantName !== "center" && (
                            <div className="relative h-[50vh] w-[60vw] max-w-[280px] md:h-[60vh] md:max-w-[300px] lg:h-[70vh] lg:max-w-[350px]">
                              <Image
                                src={product.images[0].src}
                                alt={product.images[0].alt}
                                fill
                                className="object-contain drop-shadow-[0_0_35px_rgba(227,255,135,0.45)]"
                                priority={false}
                              />
                            </div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </motion.div>

                <motion.div
                  style={{
                    opacity: rightUIOpacity,
                    x: isLg ? rightUIMovement : "0%",
                    y: isLg ? "0%" : rightUIMovement,
                  }}
                  className="absolute bottom-4 left-0 right-0 mx-auto w-[90vw] max-w-md z-50 flex flex-col items-center gap-4 lg:w-[40vw] lg:max-w-[450px] lg:bottom-36 lg:left-[5vw] lg:items-end lg:mx-0"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`images-${selectedProduct.id}`}
                      className="flex gap-4"
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.4 }}
                    >
                      {selectedProduct.images.map((image) => (
                        <ImageBox
                          key={image.src}
                          isSelected={selectedImage.src === image.src}
                          alt={image.alt}
                          src={image.src}
                          onClick={() => setSelectedImage(image)}
                        />
                      ))}
                    </motion.div>
                  </AnimatePresence>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`desc-${selectedProduct.id}`}
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.4, delay: 0.1 }}
                    >
                      <GlassCard className="p-4 lg:p-[1.5rem]">
                        <p
                          style={{
                            textShadow: "0px 1px 3px rgba(0, 0, 0, 0.5)",
                          }}
                          className="font-gothic tracking-wide font-normal text-white/90 text-sm lg:text-base"
                        >
                          {selectedProduct.description}
                        </p>
                      </GlassCard>
                    </motion.div>
                  </AnimatePresence>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`actions-${selectedProduct.id}`}
                      className="flex flex-wrap justify-center gap-4"
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      transition={{ duration: 0.4, delay: 0.2 }}
                    >
                      {items.find(
                        (item) => item.name === selectedProduct.title
                      ) ? (
                        <div className="flex gap-4">
                          <GlassCard
                            onClick={() =>
                              dispatch(
                                cartSliceACtion.changeQuantity({
                                  identifier: "dec",
                                  name: selectedProduct.title,
                                })
                              )
                            }
                            className="flex justify-center items-center p-3 lg:p-4 cursor-pointer"
                          >
                            <Minus size={20} />
                          </GlassCard>
                          <GlassCard
                            onClick={() =>
                              dispatch(
                                cartSliceACtion.changeQuantity({
                                  identifier: "inc",
                                  name: selectedProduct.title,
                                })
                              )
                            }
                            className="flex justify-center items-center p-3 lg:p-4 cursor-pointer"
                          >
                            <Plus size={20} />
                          </GlassCard>
                        </div>
                      ) : (
                        <button
                          onClick={() =>
                            dispatch(
                              cartSliceACtion.addItem({
                                id: selectedProduct.id,
                                name: selectedProduct.title,
                                quantity: 1,
                                price: 500,
                              })
                            )
                          }
                          className="card px-8 text-white text-lg uppercase cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      )}
                      <GlassCard className="tracking-widest text-base lg:text-lg py-3 px-6 lg:py-4 lg:px-8">
                        ₱500
                      </GlassCard>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  style={{
                    x: palmTreeX,
                    opacity: palmTreeOpacity,
                    filter: useTransform(
                      smoothProgress,
                      [0.5, 0.7],
                      ["blur(8px)", "blur(1px)"]
                    ),
                  }}
                  className="hidden sm:block absolute z-50 -top-10 -right-10 w-[250px] h-[250px] lg:-top-20 lg:-right-20 lg:w-[500px] lg:h-[500px]"
                  aria-hidden="true"
                >
                  <motion.div
                    className="w-full h-full"
                    animate={{ rotate: [0, 2, -1, 0] }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      className={"opacity-60"}
                      src={"/palmtree.png"}
                      fill
                      alt=""
                    />
                  </motion.div>
                </motion.div>

                <motion.div
                  animate={{ rotate: [0, 2, -1, 0] }}
                  style={{ y: foregroundLeaf }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }}
                  className="size-[150px] rotate-[45deg] origin-bottom fixed bottom-[-30px] left-[-70px] z-50 lg:size-[250px] lg:bottom-[-20px] lg:left-[-120px]"
                >
                  <Image
                    src={"/foregroundleaf1.png"}
                    alt={"foreground-leaf"}
                    className="blur-[2px]"
                    fill
                  />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
