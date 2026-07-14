"use client";
import React from "react";
import { FaRegUser } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import "./Header.css";
import { GrCart } from "react-icons/gr";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const navigate = useRouter();
  return (
    <>
      <div className="main_header">
        <div className="header_left">
          <div className="header_left_icon">
            <FiHome />
          </div>
          <div className="header_title">Shop Ease</div>
        </div>

        <div className="header_right">
          <div className="header_right_icon">
            <FaRegUser />
          </div>
          <div
            className="header_right_icon"
            onClick={() => navigate.push("/cart")}
          >
            <GrCart />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
