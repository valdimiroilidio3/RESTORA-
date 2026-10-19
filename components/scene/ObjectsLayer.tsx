"use client";

import { useState } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import { canPlace, footprintOf, getItem } from "@/lib/catalog";
import type { SceneObject } from "@/lib/types";
import { useRestaurantStore } from "@/store/useRestaurantStore";
import { ItemMesh, ItemVisualContext } from "./ItemMesh";

export function ObjectsLayer() {
  const objects = useRestaurantStore((s) => s.objects);
  return (
    <group>
      {objects.map((o) => (
        <PlacedObject key={o.id} obj={o} />
      ))}
    </group>
  );
}

function PlacedObject({ obj }: { obj: SceneObject }) {
  const item = getItem(obj.type);
  const mode = useRestaurantStore((s) => s.mode);
  const selected = useRestaurantStore((s) => s.selectedId === obj.id);
  const dragging = useRestaurantStore((s) => s.draggingId === obj.id);
  const objects = useRestaurantStore((s) => s.objects);
  const [hovered, setHovered] = useState(false);

  if (!item) return null;

  const fp = footprintOf(item, obj.rotation);
  const danger =
    dragging && !canPlace(objects, obj.type, obj.x, obj.z, obj.rotation, obj.id);

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    const st = useRestaurantStore.getState();
    if (st.mode !== "edit") return;
    e.stopPropagation();
    if (st.placingType) {
      st.pushToast("Posição inválida", "warning");
      return;
    }
    st.select(obj.id);
    st.startDrag(obj.id);
  };

  const onPointerOver = () => {
    if (useRestaurantStore.getState().mode !== "edit") return;
    setHovered(true);
    if (!useRestaurantStore.getState().placingType) {
      document.body.style.cursor = "grab";
    }
  };

  const onPointerOut = () => {
    setHovered(false);
    if (!useRestaurantStore.getState().placingType) {
      document.body.style.cursor = "auto";
    }
  };

  return (
    <group position={[obj.x, 0, obj.z]}>
      {(selected || hovered) && mode === "edit" && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, 0]}>
          <planeGeometry args={[fp.w * 0.99, fp.d * 0.99]} />
          <meshBasicMaterial
            color={selected ? "#38bdf8" : "#6366f1"}
            transparent
            opacity={selected ? 0.3 : 0.14}
            depthWrite={false}
          />
        </mesh>
      )}
      <ItemVisualContext.Provider value={{ ghost: false, danger }}>
        <group
          rotation={[0, (obj.rotation * Math.PI) / 2, 0]}
          onPointerDown={onPointerDown}
          onPointerOver={onPointerOver}
          onPointerOut={onPointerOut}
        >
          <ItemMesh type={obj.type} />
        </group>
      </ItemVisualContext.Provider>
    </group>
  );
}
