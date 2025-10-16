let qtree;
let dragState = false;

function setup() {
  createCanvas(windowWidth, windowHeight).addClass('canvas');


  let boundary = new Rectangle(width / 2, height / 2, width, height);
  qtree = new QuadTree(boundary, 4);

  const logo = document.getElementById('draggable');
  logo.addEventListener('dragstart', (e) => {
    dragState = true;
    console.log(dragState);
  });
  logo.addEventListener('dragend', (e) => {
    dragState = false;
    console.log(dragState);
  });

  textSize(20);
  textAlign(CENTER, CENTER);

  // console.log(qtree);


  // for (let i = 0; i < 500; i++) {
  //   let p = new Point(random(width), random(height));
  //   qt.insert(p);
  // }
  
  // qt.show();
}


function draw() {

  if (mouseIsPressed && dragState) {


    let m = new Point(mouseX, mouseY);
    qtree.insert(m);
      background("#131397");
  qtree.show();
  }

}

function mouseReleased() {
  dragState = false;
  console.log(dragState);
}



// function drag() {
//   dragState = true;
//   console.log(dragState);
// }

// function dragEnd() {
//   dragState = false;
//   console.log(dragState);
// }