import React from "react";
import { IoIosClose } from "react-icons/io";
import { MdDelete, MdEdit } from "react-icons/md";

const Message = ({
  show,
  setShow,
}: {
  show: boolean;
  setShow: (show: boolean) => void;
}) => {
  return (
    <div
      className={`w-screen h-screen fixed top-0 left-0 flex justify-center items-center bg-gray-900/50 text-left backdrop-blur-sm ${show ? "block" : "hidden"}`}
    >
      <div className="w-full max-w-xl p-12 rounded-xl flex flex-col gap-4 bg-black">
        <div className="flex justify-between">
          <h2 className="text-2xl mb-4">Note Content</h2>
          <IoIosClose
            onClick={() => setShow(false)}
            className=" text-4xl cursor-pointer text-gray-500 hover:text-white transition-all duration-200"
          />
        </div>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur
          praesentium velit molestiae animi vel possimus atque porro error
          consequatur eveniet illum accusamus nihil est, nesciunt debitis
          doloribus expedita deserunt rerum?
        </p>
        <div className="flex gap-3 self-end text-3xl">
          <MdEdit className="cursor-pointer text-gray-500 hover:text-white transition-all duration-200" />
          <MdDelete className="cursor-pointer text-red-500/50 hover:text-red-500 transition-all duration-200" />
        </div>
      </div>
    </div>
  );
};

export default Message;
