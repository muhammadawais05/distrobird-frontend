import css from "styled-jsx/css";

export default css.global`
  @font-face {
    font-family: "fontello";
    src: url("/fonts/fontello.eot?47148713");
    src: url("/fonts/fontello.eot?47148713#iefix")
        format("embedded-opentype"),
      url("/fonts/fontello.woff2?47148713") format("woff2"),
      url("/fonts/fontello.woff?47148713") format("woff"),
      url("/fonts/fontello.ttf?47148713") format("truetype"),
      url("/fonts/fontello.svg?47148713#fontello") format("svg");
    font-weight: normal;
    font-style: normal;
  }
  /* Chrome hack: SVG is rendered more smooth in Windozze. 100% magic, uncomment if you need it. */
  /* Note, that will break hinting! In other OS-es font will be not as sharp as it could be */
  /*
@media screen and (-webkit-min-device-pixel-ratio:0) {
  @font-face {
    font-family: 'fontello';
    src: url('/fonts/fontello.svg?47148713#fontello') format('svg');
  }
}
*/

  [class^="icon-"]:before,
  [class*=" icon-"]:before {
    font-family: "fontello";
    font-style: normal;
    font-weight: normal;
    speak: none;

    display: inline-block;
    text-decoration: inherit;
    width: 1em;
    margin-right: 0.2em;
    text-align: center;
    /* opacity: .8; */

    /* For safety - reset parent styles, that can break glyph codes*/
    font-variant: normal;
    text-transform: none;

    /* fix buttons height, for twitter bootstrap */
    line-height: 1em;

    /* Animation center compensation - margins should be symmetric */
    /* remove if not needed */
    margin-left: 0.2em;

    /* you can be more comfortable with increased icons size */
    /* font-size: 120%; */

    /* Font smoothing. That was taken from TWBS */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    /* Uncomment for 3D effect */
    /* text-shadow: 1px 1px 1px rgba(127, 127, 127, 0.3); */
  }

  .icon-search:before {
    content: "\e800";
  } /* 'î €' */
  .icon-down-open-big:before {
    content: "\e801";
  } /* 'î ' */
  .icon-left-open-big:before {
    content: "\e802";
  } /* 'î ‚' */
  .icon-comment:before {
    content: "\e803";
  } /* 'î ƒ' */
  .icon-paper-plane:before {
    content: "\e804";
  } /* 'î „' */
  .icon-right-open-big:before {
    content: "\e805";
  } /* 'î …' */
  .icon-phone:before {
    content: "\e806";
  } /* 'î †' */
  .icon-star:before {
    content: "\e807";
  } /* 'î ‡' */
  .icon-videocam:before {
    content: "\e808";
  } /* 'î ˆ' */
  .icon-camera:before {
    content: "\e809";
  } /* 'î ‰' */
  .icon-map:before {
    content: "\e80a";
  } /* 'î Š' */
  .icon-heart:before {
    content: "\e80b";
  } /* 'î ‹' */
  .icon-up-open-big:before {
    content: "\e80c";
  } /* 'î Œ' */
  .icon-music:before {
    content: "\e80d";
  } /* 'î ' */
  .icon-resize-full:before {
    content: "\e80e";
  } /* 'î Ž' */
  .icon-fire:before {
    content: "\e811";
  } /* 'î ‘' */
  .icon-reddit:before {
    content: "\e813";
  } /* 'î “' */
  .icon-youtube-play:before {
    content: "\f16a";
  } /* 'ï…ª' */
  .icon-google:before {
    content: "\f1a0";
  } /* 'ï† ' */
  .icon-behance:before {
    content: "\f1b4";
  } /* 'ï†´' */
  .icon-pinterest:before {
    content: "\f231";
  } /* 'ïˆ±' */
  .icon-whatsapp:before {
    content: "\f232";
  } /* 'ïˆ²' */
  .icon-vimeo:before {
    content: "\f27d";
  } /* 'ï‰½' */
  .icon-snapchat:before {
    content: "\f2ab";
  } /* 'ïŠ«' */
  .icon-twitter:before {
    content: "\f309";
  } /* 'ïŒ‰' */
  .icon-facebook:before {
    content: "\f30c";
  } /* 'ïŒŒ' */
  .icon-linkedin:before {
    content: "\f318";
  } /* 'ïŒ˜' */
  .icon-skype:before {
    content: "\f339";
  } /* 'ïŒ¹' */
  .icon-soundcloud:before {
    content: "\f348";
  } /* 'ïˆ' */
`;
