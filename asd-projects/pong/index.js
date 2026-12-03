/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()
  
function runProgram(){
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;
  
  // Game Item Objects
  const paddle1 = makePaddles("rightPaddle");
  const paddle2 = makePaddles("leftPaddle");
  const ball = makeBall("ball");

  const Key = {
    LEFT: "arrowLeft",
    RIGHT: "arrowRight",
    UP: "arrowUp",
    DOWN: "arrowDown",
    S: "S",
    W: "W"
  };

  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL);   // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on('eventType', handleEvent);
  $(document).on("KeyDown", handleKeyDown);
  $(document).on("KeyUp", handleKeyUP);                          // change 'eventType' to the type of event you want to handle

  ////////////////////////////////////////////////////////////////////////////////
  ///////////////////////// CORE LOGIC ///////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  /* 
  On each "tick" of the timer, a new frame is dynamically drawn using JavaScript
  by calling this function and executing the code inside.
  */
  function newFrame() {
    reDrawPaddles();
    movePaddles();
  }
  
  /* 
  Called in response to events.
  */
  function handleEvent(event) {

  }

  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////
  function makePaddles(id) {
    const paddle = {};
    paddle.id = "id";
    paddle.width = $("id").width();
    paddle.height = $("id").height();
    paddle.left = parseFloat($("id").css("left"));
    paddle.top = parseFloat($("id").css("top"));
    paddle.speedX = 0;
    paddle.speedY = 0;
    return paddle;
  }

  function makeBall(id) {
    const ballInstance = {};
    ballInstance.id = "id";
    ballInstance.width = $("id").width();
    ballInstance.height = $("id").height();
    ballInstance.speedX = 0;
    ballInstance.speedY = 0;
    return ballInstance;
  }

  function movePaddles() {
    paddle1.y += paddle1.speedY;
    paddle2.y += paddle2.speedY;
  }

  function reDrawPaddles() {
    $("#paddle1").css("top", paddle1.y);
    $("#paddle2").css("top", paddle2.y);
  }

  function handleKeyDown(event) {
     if (event.Key === "arrowUp") {
      paddle1.speedY = 10;
    } else if (event.Key === "arrowDown") {
      paddle1.speedY = 10;
    }

    if (event.Key === "W") {
      paddle2.speedY = 10;
    } else if (event.Key === "S") {
      paddle2.speedY = 10;
    }
  }

  function handleKeyUP(event) {
    if (event.Key === "arrowUp") {
      paddle1.speedY = 0;
    } else if (event.key === "arrowDown") {
      paddle1.speedY = 0;
    }

    if (event.Key === "W") {
      paddle2.speedY = 0;
    } else if (event.Key === "S") {
      paddle2.speedY = 0;
    }
  }
  
  
  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
  
}
