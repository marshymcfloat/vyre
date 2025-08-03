"use client";

import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./ReduxProvider";
import { cartSliceACtion } from "@/slice/cartSlice";

interface CartItem {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
}

export default function CartFloat() {
  const dispatch = useDispatch();
  const [detailVisibility, setDetailVisibility] = useState(false);
  const { items } = useSelector(
    (state: RootState) => state.cart as { items: CartItem[] }
  );

  return (
    <>
      <div
        className="fixed bottom-14 right-14 flex justify-center items-center rounded-full size-[50px] z-50
        cursor-pointer
        backdrop-blur-lg  
        border border-yellow-200/40 
        bg-[linear-gradient(90deg,rgba(25,25,25,0)_0%,rgba(25,25,25,0.3)_25%,rgba(25,25,25,0.3)_75%,rgba(25,25,25,0)_100%)]"
      >
        {items.length > 0 && (
          <div className="absolute top-[-5px] right-0 text-xs size-4 rounded-full bg-red-500 flex items-center justify-center">
            <span>{items.length}</span>
          </div>
        )}
        <AnimatePresence>
          {detailVisibility && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.15, ease: "easeInOut" }}
              className="absolute bottom-full right-0 mb-4 rounded-3xl drop-shadow-[0_8px_32px_rgba(0,0,0,0.35)] text-white bg-[rgba(0,0,0,0.15)] backdrop-blur-xl p-4 min-w-[300px] origin-bottom-right glass-border"
            >
              {items.length === 0 ? (
                <p className="uppercase font-montserrat text-center">
                  Your cart is empty
                </p>
              ) : (
                <div className="flex flex-col gap-3 font-gothic font-normal">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col rounded-lg border-2 p-2 border-white/20"
                    >
                      <h1 className="tracking-widest font-gothic font-normal uppercase text-xs">
                        <span className="lowercase">{item.quantity}x</span>{" "}
                        {item.name}
                      </h1>
                      <div className="flex justify-between items-center mt-1">
                        <div className="text-xs">₱{item.price}</div>
                        <div className="flex gap-4 items-center">
                          <button
                            onClick={() =>
                              dispatch(
                                cartSliceACtion.changeQuantity({
                                  identifier: "dec",
                                  name: item.name,
                                })
                              )
                            }
                            className="size-5 rounded-sm border-[2px] cursor-pointer border-white/20 flex justify-center items-center"
                          >
                            <Minus size={14} />
                          </button>
                          <button
                            onClick={() =>
                              dispatch(
                                cartSliceACtion.changeQuantity({
                                  identifier: "inc",
                                  name: item.name,
                                })
                              )
                            }
                            className="size-5 cursor-pointer bg-green-200 rounded-sm flex justify-center items-center"
                          >
                            <Plus color="black" size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="text-xs">total: ₱500</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <ShoppingCart
          color="white"
          onClick={() => setDetailVisibility((prev) => !prev)}
        />
      </div>
    </>
  );
}
