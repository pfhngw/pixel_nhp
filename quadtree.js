// letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
//                "!","@","#","$","%","^","&","*","(",")","[","]","{","}","<",">","?","/","\\","+","-","=","_","|","~",
//                "0","1","2","3","4","5","6","7","8","9"];

letters = ["a","t","o","m","i","z","e","d"
    // ,"?","/","\\","+","-","=","_","|","~",
    //            "0","1","2","3","4","5","6","7","8","9"
            ];
c = 0;

class Point{    constructor(x, y){
        this.x = x;
        this.y = y;
    }
}

class Rectangle{
    constructor(x, y, w, h){
        this.x = x; 
        this.y = y;
        this.w = w;
        this.h = h;
    }
    contains(point){
        return (point.x >= this.x - this.w &&
                point.x <= this.x + this.w &&
                point.y >= this.y - this.h &&
                point.y <= this.y + this.h);
    }
}

class QuadTree{
    constructor(boundary, n){
        this.boundary = boundary;
        this.capacity = n;
        this.points = [];
        this.divided = false;
    }

    subdivide(){
        let x = this.boundary.x;
        let y = this.boundary.y;
        let w = this.boundary.w;
        let h = this.boundary.h;

        let nw = new Rectangle(x - w/2, y + h/2, w/2, h/2);
        this.northwest = new QuadTree(nw, this.capacity);
        let ne = new Rectangle(x + w/2, y + h/2, w/2, h/2);
        this.northeast = new QuadTree(ne, this.capacity);
        let sw = new Rectangle(x - w/2, y - h/2, w/2, h/2);
        this.southwest = new QuadTree(sw, this.capacity);
        let se = new Rectangle(x + w/2, y - h/2, w/2, h/2);
        this.southeast = new QuadTree(se, this.capacity);
        this.divided = true;
    }

    insert(point){

        if(!this.boundary.contains(point)){
            return;
        }

        if(this.points.length < this.capacity){
            this.points.push(point);
        } else {
            if(!this.divided){
            this.subdivide();
            this.divided = true;
            }
            this.northwest.insert(point);
            this.northeast.insert(point);
            this.southwest.insert(point);
            this.southeast.insert(point);
        }
    }

    show(){
        stroke(135,233,16);
        strokeWeight(1);
        noFill();
        rectMode(CENTER);
        rect(this.boundary.x, this.boundary.y, this.boundary.w*2, this.boundary.h*2);
        if(this.divided){
            this.northwest.show();
            this.northeast.show();
            this.southwest.show();
            this.southeast.show();
        }
        for(let p of this.points){
            c = (c + 1) % letters.length;
            noStroke();
            fill(135,233,16);
            text(letters[c], p.x, p.y);
        }
    }
}
