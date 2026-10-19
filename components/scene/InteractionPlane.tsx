"use client";

import { useEffect, useState } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import { canPlace, getItem, snapFor } from "@/lib/catalog";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { ItemMesh, ItemVisualContext } from "./ItemMesh";

/**
 * Plano invisível que recebe os eventos de ponteiro para:
 * - pré-visualizar a colocação (ghost verde/vermelho);
 * - colocar objetos;
 * - mover objetos arrastados;
 * - cancelar a seleção ao clicar no vazio.
 */
export function InteractionPlane() {
  const placingType = useRestaurantStore((s) => s.placingType);
  const [ghost, setGhost] = useState<{ x: number; z: number; valid: boolean } | null>(null);

  // Garante que o arrasto termina mesmo se o ponteiro soltar fora do canvas.
  useEffect(() => {
    const onUp = () => {
      const st = useRestaurantStore.getState();
      if (st.draggingId) st.endDrag();
    };
    window.addEventListener("pointerup", onUp);
    return () => window.removeEventListener("pointerup", onUp);
  }, []);

  useEffect(() => {
    if (!placingType) setGhost(null);
  }, [placingType]);

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    const st = useRestaurantStore.getState();
    if (st.placingType) {
      const item = getItem(st.placingType);
      if (!item) return;
      const snapped = snapFor(item, e.point.x, e.point.z, 0);
      const valid = canPlace(st.objects, st.placingType, snapped.x, snapped.z, 0);
      setGhost((g) =>
        g && g.x === snapped.x && g.z === snapped.z && g.valid === valid
          ? g
          : { x: snapped.x, z: snapped.z, valid }
      );
    } else if (st.draggingId) {
      st.updateDrag(e.point.x, e.point.z);
    }
  };

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    // Ignora cliques que na verdade foram arrastos de câmara.
    if (e.delta > 5) return;
    const st = useRestaurantStore.getState();
    if (st.mode !== "edit") return;
    if (st.placingType) {
      st.placeAt(e.point.x, e.point.z);
      return;
    }
    st.select(null);
  };

  const onPointerUp = () => {
    const st = useRestaurantStore.getState();
    if (st.draggingId) st.endDrag();
  };

  const onLeave = () => {
    if (!useRestaurantStore.getState().placingType) setGhost(null);
  };

  const ghostItem = placingType ? getItem(placingType) : undefined;

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.001, 0]}
        onPointerMove={onMove}
        onClick={onClick}
        onPointerUp={onPointerUp}
        onPointerLeave={onLeave}
      >
        <planeGeometry args={[60, 60]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {ghost && ghostItem && (
        <group position={[ghost.x, 0, ghost.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0]}>
            <planeGeometry
              args={[ghostItem.w * 0.99, ghostItem.d * 0.99]}
            />
            <meshBasicMaterial
              color={ghost.valid ? "#22c55e" : "#ef4444"}
              transparent
              opacity={0.3}
              depthWrite={false}
            />
          </mesh>
          <ItemVisualContext.Provider
            value={{ ghost: true, danger: !ghost.valid }}
          >
            <ItemMesh type={placingType!} />
          </ItemVisualContext.Provider>
        </group>
      )}
    </group>
  );
}
