//Variable Bank
let move_speed = 3, gravity = 0.5; //storing info for the speed in the game
let bird = document.querySelector('.bird'); //document gets info from the HTML
let img = document.getElementById('bird-1');
let sound_point = new Audio('sounds effect/point.mp3')
let sound_die = new Audio('sounds effect/die.mp3')

//Getting bird element properties
let bird_props = bird.getBoundingClientRect();

//This method returns DOMReact -> top, right, bottom, left, X, y, width, height
let background = document.querySelector('.background').getBoundingClientRect();

let score_val = document.querySelector('.score_val');
let message = document.querySelector('.message');
let score_title = document.querySelector('.score_title');

//Start Screen
let game_state = 'Start';
img.style.display ='none';
message.classList.add('messageStyle');

//Play Screen
document.addEventListener('keydown', (e) => { //what happens when key down is pressed
    if(e.key == 'Enter' && game_state != 'Play'){
        document.querySelectorAll('.pipe_sprite').forEach((e) => {
            e.remove();
        });
        img.style.display = 'block';
        bird.style.top = '40vh';
        game_state = 'Play';
        message.innerHTML = '';
        score_title.innerHTML = 'Score : ';
        score_val.innerHTML = '0';
        message.classList.remove('messageStyle')
        play();
    }
});

//Create Play - ending the game and scoring points
function play(){
    function move(){
        if(game_state != 'Play') return;

        let pipe_sprite = document.querySelectorAll('.pipe_sprite');
        pipe_sprite.forEach((element) => {
            let pipe_sprite_props = element.getBoundingClientRect();
            bird_props = bird.getBoundingClientRect();

            if(pipe_sprite_props.right <= 0){
                element.remove();
            }else{ // different situations in which the bird touches a pipe, game ends
                if(bird_props.left < pipe_sprite_props.left + pipe_sprite_props.width && bird_props.left + 
                    bird_props.width > pipe_sprite_props.left && bird_props.top < pipe_sprite_props.top +
                    pipe_sprite_props.height && bird_props.top + bird_props.height > pipe_sprite_props.top){
                        game_state = 'End'; //Game ends because bird touches pipe
                        message.innerHTML = 'Game Over'.fontcolor('red') + '<br> Press Enter to Restart';
                        message.classList.add('messageStyle');
                        img.style.display = 'none';
                        sound_die.play();
                        return;
                    }else{
                        if(pipe_sprite_props.right<bird_props.left && pipe_sprite_props.right + move_speed >=
                            bird_props.left && element.increase_score == '1'){
                                score_val.innerHTML =+ score_val.innerHTML + 1; //add it
                                sound_point.play();
                            }
                            element.style.left = pipe_sprite_props.left - move_speed + 'px';
                    }
            }

        });
        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    //Implement Gravity and Movement (Flying)
    let bird_dy = 0; // dy means die (english)
    function apply_gravity(){
        if(game_state != 'Play') return;
        bird_dy += gravity;
        document.addEventListener('keydown', (e) => {
            if(e.key == 'ArrowUp' || e.key == ' '){
                img.src = 'images/Bird-2.png';
                bird_dy = -7.6;
            }
        });

        document.addEventListener('keyup', (e) => {
            if(e.key == 'ArrowUp' || e.key == ' '){
                img.src =  'images/Bird.png'
            }
        });

        if(bird_props.top <= 0 || bird_props.bottom >= background.bottom){//if the top or bottom of the bird touches the background(void) then gameover
            game_state = "End";
            message.style.left = '28vw';
            window.location.reload();
            message.classList.remove('messageStyle');
            return;
        }
        bird.style.top = bird_props.top + bird_dy + 'px';
        bird_props = bird.getBoundingClientRect();
        requestAnimationFrame(apply_gravity);
    }
    requestAnimationFrame(apply_gravity);

    //Implement Pipes

    let pipe_seperation = 0;

    let pipe_gap = 35; //gap between uppper & lower pipes

    function create_pipe(){
        if(game_state != 'Play') return;

        if(pipe_seperation > 115){
            pipe_seperation = 0

            let pipe_position = Math.floor(Math.random() * 43) + 8; //adjust space between pipes (*8 and 43)
            let pipe_sprite_inv = document.createElement('div');
            pipe_sprite_inv.className = 'pipe_sprite';
            pipe_sprite_inv.style.top = pipe_position - 70 + 'vh';
            pipe_sprite_inv.style.left = '100vw';

            document.body.appendChild(pipe_sprite_inv);
            let pipe_sprite = document.createElement('div');
            pipe_sprite.className = 'pipe_sprite';
            pipe_sprite.style.top = pipe_position + pipe_gap + 'vh';
            pipe_sprite.style.left = '100vw';
            pipe_sprite.increase_score = '1';

            document.body.appendChild(pipe_sprite);

        }
        pipe_seperation++;
        requestAnimationFrame(create_pipe);
    }
    requestAnimationFrame(create_pipe)


}




