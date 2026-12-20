import MenuPages from "@/components/templates/MenuPages";
import React from "react";

function Menu({ data }) {
  return (
    <div>
      <MenuPages data={data} />
    </div>
  );
}

export default Menu;

export async function getStaticProps() {
  const res = await fetch(`${process.env.BASE_URL}/data`);
  const data = await res.json();

  return {
    props: {
      data,
    },
    revalidate: +process.env.REVALIDATE,
  };
}
