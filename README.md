# Coastal Linen for Paseo

A light [Paseo](https://paseo.sh) theme with warm linen surfaces, slate text, and a deep teal accent. It is a port of the Coastal Linen theme from the Rex app.

## Install

```sh
paseo plugin install github:taiansu/paseo-coastal-linen
```

Then choose **Coastal Linen** in Settings → Appearance. Requires Paseo 0.19.0 or later.

## Notes

- The theme only contributes colors. It injects no CSS, so your font size settings still apply.
- Rex uses translucent tokens for controls, hover, and selection. Paseo needs opaque hex colors, so those tokens are composited onto the surface they sit on.
- Paseo themes cannot set the terminal's ANSI palette. The terminal follows the theme for black and bright black (`ring`, set to Coastal Linen's ANSI 8 gray) and keeps Paseo's light defaults for the other colors.

## Credits

Colors come from the Coastal Linen theme bundled with Rex. This project is not affiliated with Rex or Paseo.

## License

[MIT](LICENSE)
