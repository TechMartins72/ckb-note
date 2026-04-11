import React from "react";
import { IoIosClose } from "react-icons/io";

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
      </div>
    </div>
  );
};

export default Message;
