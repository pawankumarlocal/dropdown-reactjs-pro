import Child2 from "./Child2";
function Child1(props) {
  return (
    <div>
      <Child2
        MessagefromParent={props.messageforChild2}
        sendReply={props.sendBackReplytoParent}
      />
    </div>
  );
}
export default Child1;
