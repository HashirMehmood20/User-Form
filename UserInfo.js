function UserInfo(props){
  return(
    <div>
      <h2>{props.name}</h2>
      <p>{props.age}</p>
      <p> {props.age>20? "adult":"not adult"}</p>

    </div>
  )
}
export default UserInfo;