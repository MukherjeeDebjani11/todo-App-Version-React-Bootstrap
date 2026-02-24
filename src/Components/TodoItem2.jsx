function TodoItem2(){
  let TodoItem2=' Go To College';
  let todoDate2='4/10/2023';
  return(
<div  class="container">
   <div class="row kg-row">
    <div class="col-4">
     {TodoItem2}
    </div>
    <div class="col-4">
    {todoDate2}
    </div>
    <div class="col-2">
      <button type="button" class="btn btn-danger kg-button">Delete</button>
    </div>
  </div>
</div>
  );
}
export default TodoItem2;