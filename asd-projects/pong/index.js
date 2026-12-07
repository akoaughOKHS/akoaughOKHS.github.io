/* global $, sessionStorage */

$(document).ready(runProgram); // wait for the HTML / CSS elements of the page to fully load, then execute runProgram()

function runProgram() {
  ////////////////////////////////////////////////////////////////////////////////
  //////////////////////////// SETUP /////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////

  // Constant Variables
  const FRAME_RATE = 60;
  const FRAMES_PER_SECOND_INTERVAL = 1000 / FRAME_RATE;

  // Game Item Objects
  const rightPaddle = makePaddles("paddle2");
  const leftPaddle = makePaddles("paddle1");
  const ball = makeBall("ball");

  const Key = {
    LEFT: "arrowLeft",
    RIGHT: "arrowRight",
    UP: "arrowUp",
    DOWN: "arrowDown",
    S: "S",
    W: "W",
  };

  // one-time setup
  let interval = setInterval(newFrame, FRAMES_PER_SECOND_INTERVAL); // execute newFrame every 0.0166 seconds (60 Frames per second)
  $(document).on("KeyDown", handleKeyDown);
  $(document).on("KeyUp", handleKeyUP); // change 'eventType' to the type of event you want to handle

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
  function handleEvent(event) {}

  ////////////////////////////////////////////////////////////////////////////////
  ////////////////////////// HELPER FUNCTIONS ////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////
  function makePaddles(id) {
    const paddleInstance = {};
    paddleInstance.id = "id";
    paddleInstance.width = $("id").width();
    paddleInstance.height = $("id").height();
    paddleInstance.left = parseFloat($("id").css("left"));
    paddleInstance.top = parseFloat($("id").css("top"));
    paddleInstance.speedX = 0;
    paddleInstance.speedY = 0;
    return paddleInstance;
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
    leftPaddle.y += leftPaddle.speedY;
    rightPaddle.y += rightPaddle.speedY;
  }

  function reDrawPaddles() {
    $("#paddle2").css("top", leftPaddle.y);
    $("#paddle1").css("top", rightPaddle.y);
  }

  function handleKeyDown(event) {
    if (event.Key === "arrowUp") {
      leftPaddle.speedY = -5;
    }
    if (event.Key === "arrowDown") {
      leftPaddle.speedY = 5;
    }
    if (event.Key === "W") {
      rightPaddle.speedY = -5;
    }
    if (event.Key === "S") {
      rightPaddle.speedY = 5;
    }
  }

  function handleKeyUP(event) {
    if (event.Key === "arrowUp") {
      leftPaddle.speedY = 0;
    }
    if (event.key === "arrowDown") {
      leftPaddle.speedY = 0;
    }
    if (event.Key === "W") {
      rightPaddle.speedY = 0;
    }
    if (event.Key === "S") {
      rightPaddle.speedY = 0;
    }
  }

  function endGame() {
    // stop the interval timer
    clearInterval(interval);

    // turn off event handlers
    $(document).off();
  }
}
