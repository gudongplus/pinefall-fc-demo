System.register("chunks:///_virtual/ClubSedan.ts", ['cc', './Meshcraft.ts'], function (exports) {
  var cclegacy, Craft, norm, cross, sub, TAU;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      Craft = module.Craft;
      norm = module.norm;
      cross = module.cross;
      sub = module.sub;
      TAU = module.TAU;
    }],
    execute: function () {
      exports('parkSedan', parkSedan);
      cclegacy._RF.push({}, "fb3e5F+tqtB341aUqWTJtn6", "ClubSedan", undefined);

      // Local +X is the nose. Material tags in vertex alpha share one opaque draw.
      function parkSedan(root, material, owned) {
        var c = new Craft(),
          sea = 0x24aba5,
          ivory = 0xffefc8,
          steel = 0xddeaff,
          black = 0x111a24;
        var chrome = .34,
          glass = .6,
          rubber = .8,
          lens = 1;
        var line = function line(path, radius, col, tag, sides) {
          if (radius === void 0) {
            radius = .014;
          }
          if (col === void 0) {
            col = steel;
          }
          if (tag === void 0) {
            tag = chrome;
          }
          if (sides === void 0) {
            sides = 8;
          }
          for (var i = 1; i < path.length; i++) c.rod(path[i - 1], path[i], radius, col, sides, tag);
        };
        var points = function points(n, fn) {
          return Array.from({
            length: n + 1
          }, function (_, i) {
            return fn(i / n);
          });
        };
        function skin(n, m, fn, col, tag) {
          if (tag === void 0) {
            tag = 0;
          }
          var p = [],
            ns = [];
          var _loop = function _loop(i) {
            p.push(points(m, function (t) {
              return fn(i / n, t);
            }));
            ns.push([]);
          };
          for (var i = 0; i <= n; i++) {
            _loop(i);
          }
          for (var _i = 0; _i <= n; _i++) for (var j = 0; j <= m; j++) ns[_i][j] = norm(cross(sub(p[Math.min(n, _i + 1)][j], p[Math.max(_i - 1, 0)][j]), sub(p[_i][Math.min(m, j + 1)], p[_i][Math.max(j - 1, 0)])));
          var _loop2 = function _loop2(_i2) {
            var _loop3 = function _loop3(_j) {
              var quad = function quad(q) {
                return [q[_i2][_j], q[_i2 + 1][_j], q[_i2 + 1][_j + 1], q[_i2][_j + 1]];
              };
              c.face(quad(p), col, undefined, tag, quad(ns));
            };
            for (var _j = 0; _j < m; _j++) {
              _loop3(_j);
            }
          };
          for (var _i2 = 0; _i2 < n; _i2++) {
            _loop2(_i2);
          }
        }
        // Rounded enamel body, inset arches and a crowned bonnet.
        var width = function width(x) {
          return .932 - .031 * Math.pow(x / 2.3, 2) - .092 * Math.pow(Math.max(0, (Math.abs(x) - 2.04) / .28), 2);
        };
        var shoulder = function shoulder(x) {
          return .943 + .056 * Math.exp(-Math.pow(x - 1.66, 2) / .46) + .072 * Math.exp(-Math.pow(x + 2.15, 2) / .19);
        };
        var arch = function arch(x) {
          return Math.max.apply(Math, [.252].concat([-1.43, 1.43].map(function (a) {
            return Math.abs(x - a) < .418 ? .351 + Math.sqrt(Math.pow(.418, 2) - Math.pow(x - a, 2)) : .252;
          })));
        };
        var sideZ = function sideZ(x, y) {
          return width(x) - .085 * Math.pow((y - .622) / .44, 2);
        };
        var top = function top(x, t) {
          return [x, shoulder(x) + .073 * (1 - t * t) - .054 * Math.pow(t, 8), t * sideZ(x, shoulder(x) - .054)];
        };
        skin(56, 24, function (u, v) {
          return top(u * 4.64 - 2.32, v * 2 - 1);
        }, sea);
        c.box(0, .315, 0, 4.32, .19, 1.39, black, rubber);
        var _loop4 = function _loop4() {
          var s = _arr[_i3];
          var side = function side(x, y, d) {
            if (d === void 0) {
              d = 0;
            }
            return [x, y, s * (sideZ(x, y) + d)];
          };
          var edges = [-2.32, -1.849, -1.848, -1.012, -1.011, 1.011, 1.012, 1.848, 1.849, 2.32];
          var _loop5 = function _loop5() {
            var from = edges[j - 1],
              to = edges[j];
            skin(to - from < .01 ? 1 : 26, 7, function (u, v) {
              var x = from + (to - from) * u,
                y = arch(x) + (shoulder(x) - .054 - arch(x)) * v;
              return side(x, y);
            }, sea);
          };
          for (var j = 1; j < edges.length; j++) {
            _loop5();
          }
          // Two-tone rear quarters and a spear-shaped moulding sweeping into the doors.
          var sweep = function sweep(x) {
            return .793 + .095 * Math.tanh((-x - .64) * 3.4);
          };
          skin(30, 3, function (u, v) {
            var x = -2.296 + 1.95 * u;
            return side(x, sweep(x) - .103 * (1 - u) * v, .004);
          }, ivory);
          line(points(58, function (u) {
            var x = -2.29 + 4.49 * u;
            return side(x, sweep(x), .012);
          }), .021);
          line(points(25, function (u) {
            var x = -2.29 + 1.95 * u;
            return side(x, sweep(x) - .103 * (1 - u), .011);
          }), .012);
          line([side(-1.005, .302, .008), side(.996, .302, .008)], .021);
          var _loop6 = function _loop6() {
            var x = _arr2[_i4];
            line(points(10, function (t) {
              return side(x, .33 + t * .539, .005);
            }), .004, 0x123f46, rubber, 5);
          };
          for (var _i4 = 0, _arr2 = [-.976, -.144, .965]; _i4 < _arr2.length; _i4++) {
            _loop6();
          }
          for (var _i5 = 0, _arr3 = [-.84, .032]; _i5 < _arr3.length; _i5++) {
            var x = _arr3[_i5];
            c.oval(x, .725, s * .931, .06, .034, .014, steel, 12, 6, chrome);
            line([[x - .029, .724, s * .936], [x, .754, s * .974], [x + .134, .754, s * .974], [x + .147, .737, s * .946]], .014);
          }
          var _loop7 = function _loop7() {
            var x = _arr4[_i6];
            // Tyre, whitewall and concentric stamped hubcap profiles.
            var wheel = function wheel(profile, col, tag) {
              var _loop8 = function _loop8() {
                var _profile = profile[i - 1],
                  a = _profile[0],
                  b = _profile[1],
                  _profile$i = profile[i],
                  d = _profile$i[0],
                  e = _profile$i[1];
                skin(36, 1, function (u, v) {
                  return [x + Math.cos(u * TAU) * (a + (d - a) * v), .363 + Math.sin(u * TAU) * (a + (d - a) * v), s * (b + (e - b) * v)];
                }, col, tag);
              };
              for (var i = 1; i < profile.length; i++) {
                _loop8();
              }
            };
            wheel([[0, .663], [.32, .664], [.362, .7], [.362, .842], [.341, .881], [.308, .898], [.26, .9], [.19, .889], [0, .887]], 0x152029, rubber);
            wheel([[.301, .901], [.232, .907]], ivory, rubber);
            wheel([[.221, .906], [.204, .918], [.184, .907], [.162, .92], [.141, .95], [.085, .977], [0, .984]], steel, chrome);
            line(points(32, function (t) {
              return side(x - .421 * Math.cos(Math.PI * t), .35 + .421 * Math.sin(t * Math.PI), .009);
            }), .012);
            c.oval(x, .36, s * .678, .419, .417, .036, black, 12, 8, rubber);
          };
          for (var _i6 = 0, _arr4 = [-1.43, 1.43]; _i6 < _arr4.length; _i6++) {
            _loop7();
          }
          // The curved flanks of the front wings and the narrow tail fins.
          c.oval(1.88, .847, s * .716, .492, .207, .194, sea, 24, 12);
          line(points(22, function (t) {
            return [1.1 + t * 1.206, 1.02 + .039 * Math.sin(t * Math.PI) - .085 * Math.pow(t, 5), s * (.666 + .056 * t)];
          }), .013);
          c.oval(-1.96, .916, s * .739, .403, .125, .124, sea, 22, 10);
          line([[-1.3, .969, s * .738], [-1.98, 1.048, s * .74], [-2.324, 1.014, s * .737]], .016);
        };
        for (var _i3 = 0, _arr = [-1, 1]; _i3 < _arr.length; _i3++) {
          _loop4();
        }
        // Six-window cabin. Curved windshield and backlight meet the roof rails.
        var sideGlass = function sideGlass(s, u, v) {
          return [-1.58 + .50 * v + u * (2.644 - .922 * v), 1.008 + .472 * v + .023 * Math.sin(Math.PI * u), s * (.793 - .128 * v + .026 * Math.sin(v * Math.PI) - .083 * Math.pow(u * 2 - 1, 6))];
        };
        var _loop9 = function _loop9() {
          var s = _arr5[_i7];
          skin(32, 8, function (u, v) {
            return sideGlass(s, u, v);
          }, 0x203948, glass);
          var _loop10 = function _loop10() {
            var v = _arr6[_i8];
            line(points(30, function (u) {
              return sideGlass(s, u, v);
            }), .026);
          };
          for (var _i8 = 0, _arr6 = [0, 1]; _i8 < _arr6.length; _i8++) {
            _loop10();
          }
          var _loop11 = function _loop11() {
            var u = _arr7[_i9];
            var strip = points(10, function (t) {
              return sideGlass(s, u, t);
            });
            line(strip, u === 0 ? .079 : u === 1 ? .047 : u === .521 ? .041 : .015, u === 0 || u === 1 ? ivory : steel, u === 0 || u === 1 ? 0 : chrome);
          };
          for (var _i9 = 0, _arr7 = [0, .123, .521, .906, 1]; _i9 < _arr7.length; _i9++) {
            _loop11();
          }
          var end = function end(u, v) {
            var _sideGlass = sideGlass(1, s > 0 ? 1 : 0, v),
              x = _sideGlass[0],
              y = _sideGlass[1],
              z = _sideGlass[2],
              t = 2 * u - 1;
            return [x + s * (.165 - .077 * v) * (1 - t * t), y + .027 * (1 - t * t), z * t];
          };
          skin(20, 9, end, 0x203947, glass);
          var _loop12 = function _loop12() {
            var v = _arr8[_i10];
            line(points(22, function (t) {
              return end(t, v);
            }), .023);
          };
          for (var _i10 = 0, _arr8 = [0, 1]; _i10 < _arr8.length; _i10++) {
            _loop12();
          }
          var _loop13 = function _loop13() {
            var k = _arr9[_i11];
            line(points(12, function (t) {
              return end(k * .226 + .5 + .14 * t, .067 + .072 * t);
            }), .009, black, rubber);
          };
          for (var _i11 = 0, _arr9 = [-1, 1]; _i11 < _arr9.length; _i11++) {
            _loop13();
          }
          // Mirror and bright drip rail.
          line([[.811, 1.013, s * .755], [.785, 1.122, s * .955]], .019);
          c.oval(.768, 1.128, s * .979, .044, .073, .095, steel, 16, 8, chrome);
          c.oval(.735, 1.128, s * .979, .012, .054, .078, 0x486779, 14, 6, glass);
        };
        for (var _i7 = 0, _arr5 = [-1, 1]; _i7 < _arr5.length; _i7++) {
          _loop9();
        }
        var roof = function roof(u, v) {
          var a = u * TAU,
            t = v * Math.PI / 2,
            q = function q(x) {
              return Math.sign(x) * Math.pow(Math.abs(x), .48);
            };
          return [-.219 + 1.002 * q(Math.cos(a)) * Math.cos(t), 1.467 + .143 * Math.sin(t), .703 * q(Math.sin(a)) * Math.cos(t)];
        };
        skin(64, 8, roof, ivory);
        line(points(64, function (u) {
          return roof(u, 0);
        }), .018);
        // Chrome grille and single round sealed beams. No badge or lettering.
        var _loop14 = function _loop14() {
          var s = _arr10[_i12];
          skin(18, 8, function (u, v) {
            var _top = top(2.32 * s, 2 * u - 1),
              x = _top[0],
              y = _top[1],
              z = _top[2];
            return [x, .258 + (y - .258) * v, z];
          }, sea);
          var bumper = function bumper(t) {
            return [s * (2.421 - .266 * Math.pow(t, 10)), .398 + .023 * t * t, .919 * t];
          };
          line(points(38, function (t) {
            return bumper(t * 2 - 1);
          }), .076, steel, chrome, 14);
          for (var _i13 = 0, _arr11 = [-1, 1]; _i13 < _arr11.length; _i13++) {
            var k = _arr11[_i13];
            c.oval(s * 2.44, .404, k * .492, .073, .136, .048, steel, 14, 10, chrome);
            c.oval(s * 2.327, .635, k * .726, .045, .052, .097, steel, 18, 8, chrome);
            c.oval(s * 2.354, .635, k * .726, .032, .036, .078, s > 0 ? 0xffb64c : 0xc71f25, 16, 8, lens);
          }
          c.box(s * 2.496, .408, 0, .021, .147, .334, 0x91a8ad, chrome);
          c.box(s * 2.51, .408, 0, .012, .12, .302, 0x203949, rubber);
        };
        for (var _i12 = 0, _arr10 = [-1, 1]; _i12 < _arr10.length; _i12++) {
          _loop14();
        }
        c.box(2.333, .674, 0, .038, .321, 1.063, 0x0c1c25, rubber);
        for (var i = -10; i <= 10; i++) line([[2.365, .524, i * .05], [2.365, .821, i * .05]], .006, steel, chrome, 5);
        for (var _i14 = 0; _i14 < 5; _i14++) line([[2.371, .541 + _i14 * .066, -.527], [2.371, .541 + _i14 * .066, .527]], .011);
        var _loop15 = function _loop15() {
          var s = _arr12[_i15];
          line([[2.358, .51, s * .523], [2.357, .811, s * .557], [2.351, .844, s * .48], [2.351, .844, 0]], .024);
          c.oval(2.339, .86, s * .714, .079, .171, .172, steel, 28, 14, chrome);
          c.oval(2.387, .86, s * .714, .047, .136, .136, 0xffebba, 26, 14, lens);
          c.oval(-2.314, .863, s * .733, .066, .154, .098, steel, 18, 10, chrome);
          c.oval(-2.351, .862, s * .733, .054, .124, .073, 0xcf1124, 18, 10, lens);
          line([[-2.34, .764, s * .66], [-2.343, .716, s * .36], [-2.343, .716, 0]], .014);
          line(points(18, function (t) {
            return [1.27 + t * .95, 1.067 - .048 * t * t, s * (.42 + .04 * t)];
          }), .009);
        };
        for (var _i15 = 0, _arr12 = [-1, 1]; _i15 < _arr12.length; _i15++) {
          _loop15();
        }
        var car = c.mount(root, 'Club sedan', material, owned);
        car.setScale(1.15, 1.15, 1.15);
        car.setPosition(-66.4, 4.82, 5.47);
        car.setRotationFromEuler(0, 180, 0);
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FestiveBall.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Meshcraft.ts', './Practice.ts'], function (exports) {
  var _construct, _createForOfIteratorHelperLoose, cclegacy, Quat, Vec3, Vec4, Craft, scale, norm, TAU, cross, add, sub, TUNE;
  return {
    setters: [function (module) {
      _construct = module.construct;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Quat = module.Quat;
      Vec3 = module.Vec3;
      Vec4 = module.Vec4;
    }, function (module) {
      Craft = module.Craft;
      scale = module.scale;
      norm = module.norm;
      TAU = module.TAU;
      cross = module.cross;
      add = module.add;
      sub = module.sub;
    }, function (module) {
      TUNE = module.TUNE;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ce06d3GWuxDzJXB2rCh2NVQ", "FestiveBall", undefined);

      // A small variation in packing pressure gives both the silhouette and the
      // wire a shared surface. The collision radius stays in the match simulation.
      function radius(n) {
        var x = n[0],
          y = n[1],
          z = n[2];
        var coarse = Math.sin(4 * x + 3 * y) * Math.cos(3 * z - 2 * x);
        var fine = Math.sin(9 * y - 3 * z + x) * Math.sin(6 * x + 2 * z);
        return TUNE.radius * (.995 + .014 * coarse + .009 * fine);
      }
      function surface(direction, lift) {
        if (lift === void 0) {
          lift = 0;
        }
        var n = norm(direction);
        return scale(n, radius(n) + lift);
      }
      function surfaceNormal(n) {
        var t = norm(cross(n, Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0]));
        var b = cross(n, t);
        var slope = function slope(axis) {
          return sub(surface(add(n, scale(axis, .009))), surface(add(n, scale(axis, -.009))));
        };
        return norm(cross(slope(t), slope(b)));
      }
      function snowShell(m, lamps) {
        var steps = 19;
        var axes = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
        var _loop = function _loop() {
          var axis = _axes[_i];
          var u = norm(cross(axis, Math.abs(axis[1]) > .9 ? [1, 0, 0] : [0, 1, 0])),
            v = cross(axis, u);
          var points = [],
            normals = [],
            spill = [];
          for (var j = 0; j <= steps; j++) for (var i = 0; i <= steps; i++) {
            var n = norm(add(axis, add(scale(u, i * 2 / steps - 1), scale(v, j * 2 / steps - 1))));
            var p = surface(n);
            points.push(p);
            normals.push(surfaceNormal(n));
            var irradiance = 0;
            for (var _iterator = _createForOfIteratorHelperLoose(lamps), _step; !(_step = _iterator()).done;) {
              var lamp = _step.value;
              var dx = lamp[0] - p[0],
                dy = lamp[1] - p[1],
                dz = lamp[2] - p[2];
              var d2 = dx * dx + dy * dy + dz * dz;
              irradiance += .72 * Math.exp(-d2 / .0032) + .30 * Math.exp(-d2 / .014);
            }
            spill.push(Math.min(1, irradiance));
          }
          for (var _j = 0; _j < steps; _j++) for (var _i2 = 0; _i2 < steps; _i2++) {
            var k = _j * (steps + 1) + _i2,
              ids = [k, k + 1, k + steps + 2, k + steps + 1];
            m.face(ids.map(function (index) {
              return points[index];
            }), 0xffffff, undefined, ids.map(function (index) {
              return spill[index];
            }), ids.map(function (index) {
              return normals[index];
            }));
          }
        };
        for (var _i = 0, _axes = axes; _i < _axes.length; _i++) {
          _loop();
        }
      }
      function strand(t) {
        var lat = -.99 + t * 1.98,
          angle = .85 + TAU * 2.24 * t;
        var x = Math.cos(lat) * Math.cos(angle),
          y = Math.sin(lat);
        var tilt = -1.02;
        return [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt), Math.cos(lat) * Math.sin(angle)];
      }
      var FestiveBall = exports('FestiveBall', /*#__PURE__*/function () {
        function FestiveBall(parent, materials, owned) {
          var _this = this;
          this.node = void 0;
          this.spin = new Quat();
          this.delta = new Quat();
          this.axis = new Vec3();
          this.localLights = [];
          this.worldLights = [];
          this.rotated = new Vec3();
          this.ground = void 0;
          this.lightHandle = void 0;
          var shell = new Craft(),
            string = new Craft(),
            lights = new Craft();
          var lampPositions = [];
          for (var i = 0; i < 19; i++) lampPositions.push(surface(strand(i / 18), .008));
          snowShell(shell, lampPositions);
          this.node = shell.mount(parent, 'Hand-packed snowball', materials.snowball, owned);
          this.ground = materials.field;
          this.lightHandle = this.ground.passes[0].getHandle('lightPositions');
          var prev = surface(strand(0), .0017);
          for (var _i3 = 1; _i3 <= 144; _i3++) {
            var next = surface(strand(_i3 / 144), .0017);
            string.rod(prev, next, .0026, 0xc49965, 8, .22);
            prev = next;
          }
          lampPositions.forEach(function (lamp, i) {
            var n = strand(i / 18);
            _this.localLights.push(_construct(Vec3, lamp));
            _this.worldLights.push(new Vec4(0, 0, 0, i % 3 ? 1 : 0));
            string.rod(surface(n, .001), surface(n, .006), .0075, 0xc99865, 10, .18);
            string.oval.apply(string, lamp.concat([.0088, .0088, .0088, i % 3 ? 0xfff5dc : 0xffe4bb, 12, 8, 1]));
            lights.sprite(lamp, i % 3 ? .146 : .158, i % 3 ? 0xffd197 : 0xffbe84, .92);
          });
          string.mount(this.node, 'Brass wire and glass bulbs', materials.solid, owned);
          lights.mount(this.node, 'Amber lamp halos', materials.bulbBloom, owned);
        }
        var _proto = FestiveBall.prototype;
        _proto.pose = function pose(g, dt) {
          var b = g.ball,
            h = Math.hypot(b.vx, b.vz);
          if (h > .015) {
            this.axis.set(b.vz / h, 0, -b.vx / h);
            Quat.fromAxisAngle(this.delta, this.axis, h * dt / TUNE.radius * (b.y > TUNE.radius + .02 ? .77 : 1));
            Quat.multiply(this.spin, this.delta, this.spin);
            Quat.normalize(this.spin, this.spin);
          }
          this.node.setRotation(this.spin);
          this.node.setPosition(b.x, b.y, b.z);
          for (var i = 0; i < this.localLights.length; i++) {
            var lamp = this.worldLights[i];
            Vec3.transformQuat(this.rotated, this.localLights[i], this.spin);
            lamp.set(this.rotated.x + b.x, this.rotated.y + b.y, this.rotated.z + b.z, lamp.w);
          }
          this.ground.passes[0].setUniformArray(this.lightHandle, this.worldLights);
        };
        return FestiveBall;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Footballer.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Meshcraft.ts', './Practice.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, Node, Craft, TAU, TUNE;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
    }, function (module) {
      Craft = module.Craft;
      TAU = module.TAU;
    }, function (module) {
      TUNE = module.TUNE;
    }],
    execute: function () {
      cclegacy._RF.push({}, "883e1l2ve5GaqqNKwRJ/6wo", "Footballer", undefined);
      var trim = 0xe9dcb6,
        skin = 0xeab38b,
        boot = 0x493d40,
        navy = 0x2b4052;
      function joint(parent, name, p) {
        var n = new Node(name);
        n.parent = parent;
        n.setPosition.apply(n, p);
        return n;
      }
      function digit(m, x, num) {
        var lines = {
          '0': [[-.035, .071, .035, .071], [.035, .071, .035, -.071], [.035, -.071, -.035, -.071], [-.035, -.071, -.035, .071]],
          '1': [[-.032, .04, 0, .071], [0, .071, 0, -.071], [-.032, -.071, .032, -.071]],
          '7': [[-.035, .071, .045, .071], [.045, .071, -.018, -.071]]
        };
        for (var _iterator = _createForOfIteratorHelperLoose(lines[num]), _step; !(_step = _iterator()).done;) {
          var _step$value = _step.value,
            a = _step$value[0],
            b = _step$value[1],
            c = _step$value[2],
            d = _step$value[3];
          m.rod([x + a, 1.12 + b, .269], [x + c, 1.12 + d, .269], .015, trim, 6, .35);
        }
      }
      var Footballer = exports('Footballer', /*#__PURE__*/function () {
        function Footballer(parent, mat, owned, away, slot) {
          var _this = this;
          if (away === void 0) {
            away = false;
          }
          if (slot === void 0) {
            slot = away ? 1 : 0;
          }
          this.root = void 0;
          this.body = void 0;
          this.head = void 0;
          this.legs = [];
          this.shins = [];
          this.arms = [];
          this.scarfEnd = void 0;
          var coat = [0x237773, 0xc54b3c, 0xe9a637, 0x416bc1][slot],
            scarf = away ? 0xf0ad51 : 0xc3493d,
            hat = away ? 0x336284 : 0xd04f42;
          this.root = joint(parent, 'Number ' + ['07', '01', '17', '11'][slot], [0, 0, 0]);
          this.body = joint(this.root, 'Torso pivot', [0, 0, 0]);
          var part = function part(n, name, fn) {
            var m = new Craft();
            fn(m);
            return m.mount(n, name, mat, owned);
          };
          part(this.body, 'Quilted winter kit', function (m) {
            m.lathe(0, 0, 0, [[.76, .26, .19], [.83, .333, .243], [.95, .344, .26], [1.13, .338, .267], [1.29, .318, .237], [1.37, .23, .18]], coat, 24);
            m.lathe(0, 0, 0, [[.775, .27, .197], [.802, .318, .232], [.84, .336, .249]], 0x244f58, 24);
            m.lathe(0, 0, 0, [[.85, .335, .247], [.884, .342, .256]], trim, 24);
            m.rod([0, .88, -.25], [0, 1.34, -.195], .014, trim, 5);
            digit(m, -.057, slot >= 2 ? '1' : '0');
            digit(m, .055, away ? '1' : '7');
            m.lathe(0, 0, 0, [[1.29, .25, .20], [1.325, .284, .223], [1.414, .259, .218], [1.44, .205, .17]], scarf, 22);
            m.lathe(0, 0, 0, [[1.355, .285, .227], [1.376, .279, .225]], 0xeea455, 22);
          });
          this.scarfEnd = joint(this.body, 'Loose scarf', [.22, 1.35, .13]);
          part(this.scarfEnd, 'Woven scarf end', function (m) {
            m.lathe(0, 0, 0, [[-.38, .072, .032, .08, .13], [-.32, .080, .035, .07, .12], [-.12, .080, .04, .015, .09], [0, .062, .04]], scarf, 9);
            for (var _i = 0, _arr = [-.32, -.27]; _i < _arr.length; _i++) {
              var d = _arr[_i];
              m.box(.064, d, .12, .147, .026, .064, 0xf3bf69);
            }
          });
          this.head = joint(this.body, 'Head pivot', [0, 1.39, -.015]);
          part(this.head, 'Face, ears and patterned wool cap', function (m) {
            m.oval(0, .16, 0, .264, .269, .236, skin, 22, 14);
            for (var _i2 = 0, _arr2 = [-1, 1]; _i2 < _arr2.length; _i2++) {
              var s = _arr2[_i2];
              m.oval(s * .254, .152, .008, .061, .081, .061, 0xdf9e7f, 12, 7);
              m.oval(s * .091, .176, -.211, .024, .032, .017, 0x3b343b, 10, 6);
              m.oval(s * .146, .111, -.181, .047, .025, .015, 0xe49482, 10, 5);
            }
            m.oval(0, .123, -.228, .041, .044, .042, 0xe6a17c);
            m.lathe(0, 0, 0, [[.167, .251, .224], [.245, .277, .252], [.32, .267, .24]], 0x65493c, 22);
            m.lathe(0, 0, 0, [[.229, .275, .245], [.25, .294, .267], [.326, .294, .267], [.405, .271, .249], [.49, .21, .19], [.538, .113, .105], [.551, .03, .03]], hat, 26);
            m.lathe(0, 0, 0, [[.247, .296, .268], [.258, .302, .273], [.315, .298, .272], [.333, .292, .267]], 0x9e3d38, 26);
            m.lathe(0, 0, 0, [[.338, .29, .266], [.355, .288, .264]], trim, 26);
            var p = function p(a, y) {
              return [Math.sin(a) * .283, y, Math.cos(a) * .259];
            };
            for (var i = 0; i < 16; i++) {
              var a = i * TAU / 16;
              m.rod(p(a - .113, .377), p(a, .407), .013, trim, 4);
              m.rod(p(a, .407), p(a + .113, .377), .013, trim, 4);
            }
            m.oval(.017, .594, .018, .093, .10, .092, trim, 14, 8);
          });
          var _loop = function _loop() {
            var s = _arr3[_i3];
            var hip = joint(_this.body, 'Hip', [s * .15, .81, 0]),
              knee = joint(hip, 'Knee', [0, -.34, .006]);
            _this.legs.push(hip);
            _this.shins.push(knee);
            part(hip, 'Thermal trousers', function (m) {
              return m.lathe(0, 0, 0, [[-.39, .09, .10], [-.31, .112, .119], [-.12, .134, .14], [.04, .128, .137]], navy, 14);
            });
            part(knee, 'Sock, boot and sole', function (m) {
              m.lathe(0, 0, 0, [[-.33, .08, .098], [-.29, .102, .11], [-.10, .106, .115], [.01, .105, .112]], 0x3c5666, 14);
              m.lathe(0, 0, 0, [[-.227, .105, .116], [-.196, .107, .117]], trim, 14);
              m.oval(0, -.323, -.053, .116, .102, .173, boot, 16);
              m.oval(0, -.372, -.080, .121, .051, .18, 0x273641, 16, 5);
              m.rod([-.07, -.298, -.16], [.07, -.298, -.16], .013, trim, 5);
            });
            var shoulder = joint(_this.body, 'Shoulder', [s * .289, 1.256, 0]);
            _this.arms.push(shoulder);
            part(shoulder, 'Jacket sleeve and mitten', function (m) {
              m.lathe(0, 0, 0, [[-.35, .08, .088, s * .095, -.027], [-.29, .103, .102, s * .086, .007], [-.13, .128, .134, s * .062, .014], [.028, .127, .125], [.063, .086, .09]], coat, 15);
              m.lathe(s * .092, -.32, -.025, [[-.025, .093, .10], [.018, .10, .112]], trim, 12);
              m.oval(s * .101, -.392, -.047, .095, .114, .095, 0xb24b3e, 14);
              m.oval(s * .051, -.380, -.11, .055, .061, .055, 0xc45a45, 9);
            });
          };
          for (var _i3 = 0, _arr3 = [-1, 1]; _i3 < _arr3.length; _i3++) {
            _loop();
          }
        }
        var _proto = Footballer.prototype;
        _proto.pose = function pose(g, time, p) {
          if (p === void 0) {
            p = g.player;
          }
          var speed = Math.min(1, Math.hypot(p.vx, p.vz) / TUNE.speed),
            cycle = p.stride;
          var k = p.kick / .32,
            kick = k > 0 ? Math.sin((1 - k) * Math.PI * 1.23) * Math.min(1, (1 - k) * 11) : 0;
          this.root.setPosition(p.x, 0, p.z);
          this.root.setRotationFromEuler(0, p.angle * 180 / Math.PI, 0);
          this.body.setPosition(0, -.040 + .048 * Math.abs(Math.cos(cycle)) * speed + .008 * Math.sin(time * 2.5) * (1 - speed), 0);
          this.body.setRotationFromEuler(-speed * 4 - kick * 2, 0, Math.sin(cycle) * 2.7 * speed);
          this.head.setRotationFromEuler(speed * 2, Math.sin(time * 1.7) * 2.5 * (1 - speed), -Math.sin(cycle) * 1.8 * speed);
          for (var i = 0; i < 2; i++) {
            var swing = Math.sin(cycle + i * Math.PI) * speed;
            this.legs[i].setRotationFromEuler(swing * 36 + (i ? kick * 64 : -kick * 8), 0, 0);
            this.shins[i].setRotationFromEuler(-Math.max(0, -swing) * 41 - (i ? Math.max(0, k - .68) * 70 : 0), 0, 0);
            this.arms[i].setRotationFromEuler(-swing * 29 - 8, 0, (i ? 1 : -1) * (7 + Math.abs(kick) * 13));
          }
          this.scarfEnd.setRotationFromEuler(-speed * 17 + Math.sin(time * 7) * 5, 0, 8 + speed * 9);
        };
        return Footballer;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./ClubSedan.ts', './FestiveBall.ts', './Footballer.ts', './MatchEffects.ts', './Meshcraft.ts', './Online.ts', './Park.ts', './Practice.ts', './Scoreboard.ts', './SnowPractice.ts', './Summit.ts', './Village.ts', './Walk.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/MatchEffects.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Meshcraft.ts', './Practice.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, instantiate, TAU, random, Craft, FIELD;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      instantiate = module.instantiate;
    }, function (module) {
      TAU = module.TAU;
      random = module.random;
      Craft = module.Craft;
    }, function (module) {
      FIELD = module.FIELD;
    }],
    execute: function () {
      cclegacy._RF.push({}, "fbfb1gGBZ5EZqUS5DPcJWtV", "MatchEffects", undefined);
      var MatchEffects = exports('MatchEffects', /*#__PURE__*/function () {
        function MatchEffects(parent, mat, owned) {
          this.controlRing = void 0;
          this.rng = random(FIELD.seed + 1);
          this.snow = [];
          this.ribbon = [];
          this.marks = [];
          this.snowIndex = 0;
          this.ribbonIndex = 0;
          this.printIndex = 0;
          this.trail = 0;
          var ring = new Craft();
          var point = function point(a, r) {
            return [Math.cos(a) * r, 0, Math.sin(a) * r];
          };
          for (var i = 0; i < 64; i++) {
            if (i % 16 === 0) continue;
            var a = TAU * i / 64,
              b = TAU * (i + 1) / 64;
            ring.face([point(a, .38), point(b, .38), point(b, .405), point(a, .405)], 0xffda86, [0, 1, 0], .7);
          }
          this.controlRing = ring.mount(parent, 'Possession ring', mat.solid, owned);
          this.controlRing.active = false;
          for (var _i = 0, _arr = [false, true]; _i < _arr.length; _i++) {
            var ribbon = _arr[_i];
            var arr = ribbon ? this.ribbon : this.snow;
            for (var _i2 = 0; _i2 < (ribbon ? 40 : 24); _i2++) {
              var mesh = new Craft();
              var n = void 0;
              if (_i2 < (ribbon ? 4 : 1)) {
                if (ribbon) mesh.box(0, 0, 0, .068, .14, .024, [0xffc66f, 0xcd665a, 0x69bdaf, 0xe9deb8][_i2], .6);else mesh.sprite([0, 0, 0], .051, 0xe8f2f1, .81);
                n = mesh.mount(parent, ribbon ? 'Paper ribbon' : 'Snow spray', ribbon ? mat.solid : mat.flakes, owned);
              } else {
                n = instantiate(arr[_i2 % (ribbon ? 4 : 1)].n);
                n.parent = parent;
              }
              n.active = false;
              arr.push({
                n: n,
                t: 0,
                life: 0,
                x: 0,
                y: 0,
                z: 0,
                vx: 0,
                vy: 0,
                vz: 0,
                size: 1,
                ribbon: ribbon
              });
            }
          }
          var stamp = new Craft();
          stamp.face([[-1, 0, -1], [-1, 0, 1], [1, 0, 1], [1, 0, -1]], 0xffffff, [0, 1, 0]);
          for (var _i3 = 0; _i3 < 24; _i3++) {
            var _n = _i3 ? instantiate(this.marks[0].n) : stamp.mount(parent, 'Boot impression', mat.print, owned);
            _n.parent = parent;
            _n.active = false;
            this.marks.push({
              n: _n,
              life: 0
            });
          }
        }
        var _proto = MatchEffects.prototype;
        _proto.burst = function burst(x, y, z, count, force, ribbon) {
          if (ribbon === void 0) {
            ribbon = false;
          }
          for (var i = 0; i < count; i++) {
            var r = this.rng,
              angle = r() * TAU,
              speed = (.3 + r() * 1.9) * force;
            var f = ribbon ? this.ribbon[this.ribbonIndex++ % this.ribbon.length] : this.snow[this.snowIndex++ % this.snow.length];
            f.t = 0;
            f.life = ribbon ? 1 + r() * .85 : .24 + r() * .32;
            f.x = x;
            f.y = y;
            f.z = z;
            f.vx = Math.cos(angle) * speed;
            f.vz = Math.sin(angle) * speed;
            f.vy = (.5 + r() * 2.3) * force;
            f.size = .55 + r() * .8;
            f.n.active = true;
            f.n.setPosition(x, y, z);
            f.n.setScale(f.size, f.size, f.size);
          }
        };
        _proto.event = function event(_event, g) {
          var p = g.player,
            b = g.ball;
          if (_event === 'step') {
            var side = Math.floor(p.stride / Math.PI) % 2 ? 1 : -1,
              dx = Math.cos(p.angle) * side * .15,
              dz = -Math.sin(p.angle) * side * .15;
            var f = this.marks[this.printIndex++ % this.marks.length];
            f.life = 4;
            f.n.active = true;
            f.n.setPosition(p.x + dx, .003, p.z + dz);
            f.n.setRotationFromEuler(0, p.angle * 180 / Math.PI, 0);
            f.n.setScale(.102, 1, .156);
            this.burst(p.x + dx, .055, p.z + dz, 3, .59);
          }
          if (_event === 'shot' || _event === 'touch') this.burst(b.x, .10, b.z, _event === 'shot' ? 14 : 4, _event === 'shot' ? 1.3 : .63);
          if (_event === 'goal') {
            for (var _i4 = 0, _arr2 = [-1, 1]; _i4 < _arr2.length; _i4++) {
              var s = _arr2[_i4];
              this.burst(g.rules.goalHalf * s, g.rules.crossbar * .7, Math.sign(b.z) * g.rules.halfLength, 20, 2, true);
            }
          }
        };
        _proto.update = function update(dt, g) {
          this.controlRing.active = g.player.carry;
          if (g.player.carry) this.controlRing.setPosition(g.ball.x, .025, g.ball.z);
          var b = g.ball;
          this.trail -= dt;
          if (this.trail < 0 && Math.hypot(b.vx, b.vz) > 8 && b.y < FIELD.radius + .05) {
            this.burst(b.x, .06, b.z, 2, .47);
            this.trail = .07;
          }
          for (var _i5 = 0, _arr3 = [this.snow, this.ribbon]; _i5 < _arr3.length; _i5++) {
            var arr = _arr3[_i5];
            for (var _iterator = _createForOfIteratorHelperLoose(arr), _step; !(_step = _iterator()).done;) {
              var f = _step.value;
              if (!f.n.active) continue;
              f.t += dt;
              if (f.t >= f.life) {
                f.n.active = false;
                continue;
              }
              f.x += f.vx * dt;
              f.y += f.vy * dt;
              f.z += f.vz * dt;
              f.vy -= (f.ribbon ? 6.9 : 8) * dt;
              f.n.setPosition(f.x, Math.max(.025, f.y), f.z);
              var s = f.size * Math.min(1, (f.life - f.t) * 6);
              f.n.setScale(s, s, s);
              if (f.ribbon) f.n.setRotationFromEuler(f.x * 24 + f.t * 190, f.t * 155, f.z * 18 + f.t * 102);
            }
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.marks), _step2; !(_step2 = _iterator2()).done;) {
            var _f = _step2.value;
            if (_f.n.active) {
              _f.life -= dt;
              if (_f.life <= 0) _f.n.active = false;else if (_f.life < .7) _f.n.setScale(.102 * _f.life / .7, 1, .156 * _f.life / .7);
            }
          }
        };
        return MatchEffects;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Meshcraft.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, Node, utils, MeshRenderer;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
      utils = module.utils;
      MeshRenderer = module.MeshRenderer;
    }],
    execute: function () {
      exports('random', random);
      cclegacy._RF.push({}, "73007GHgidLnLNNPiWsKmec", "Meshcraft", undefined);
      var TAU = exports('TAU', Math.PI * 2);
      function random(seed) {
        return function () {
          seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
          return seed / 4294967296;
        };
      }
      var add = exports('add', function add(a, b) {
        return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
      });
      var sub = exports('sub', function sub(a, b) {
        return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
      });
      var scale = exports('scale', function scale(p, s) {
        return [p[0] * s, p[1] * s, p[2] * s];
      });
      var norm = exports('norm', function norm(p) {
        return scale(p, 1 / (Math.hypot.apply(Math, p) || 1));
      });
      var cross = exports('cross', function cross(a, b) {
        return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      });
      var mix = exports('mix', function mix(a, b, f) {
        return add(a, scale(sub(b, a), f));
      });
      var chunk = function chunk() {
        return {
          positions: [],
          normals: [],
          colors: [],
          indices: [],
          uvs: []
        };
      };
      /** All distances are local to a placement. Static geometry shares 16-bit indexed batches. */
      var Craft = exports('Craft', /*#__PURE__*/function () {
        function Craft() {
          this.chunks = [chunk()];
          this.buf = this.chunks[0];
          this.x = 0;
          this.y = 0;
          this.z = 0;
          this.s = 1;
          this.yaw = 0;
          this.c = 1;
          this.sn = 0;
        }
        var _proto = Craft.prototype;
        _proto.place = function place(at, angle, size, draw) {
          var pos = this.point(at),
            old = [this.x, this.y, this.z, this.s, this.yaw, this.c, this.sn];
          this.x = pos[0];
          this.y = pos[1];
          this.z = pos[2];
          this.s *= size;
          this.yaw += angle;
          this.c = Math.cos(this.yaw);
          this.sn = Math.sin(this.yaw);
          draw();
          this.x = old[0];
          this.y = old[1];
          this.z = old[2];
          this.s = old[3];
          this.yaw = old[4];
          this.c = old[5];
          this.sn = old[6];
        };
        _proto.point = function point(p) {
          return [this.x + this.s * (p[0] * this.c + p[2] * this.sn), this.y + this.s * p[1], this.z + this.s * (p[2] * this.c - p[0] * this.sn)];
        };
        _proto.reserve = function reserve(n) {
          if (this.buf.positions.length / 3 + n > 60000) {
            this.buf = chunk();
            this.chunks.push(this.buf);
          }
        };
        _proto.vertex = function vertex(p, n, col, emit, u, v) {
          var _this$buf$positions;
          if (u === void 0) {
            u = 0;
          }
          if (v === void 0) {
            v = 0;
          }
          (_this$buf$positions = this.buf.positions).push.apply(_this$buf$positions, this.point(p));
          this.buf.normals.push(n[0] * this.c + n[2] * this.sn, n[1], n[2] * this.c - n[0] * this.sn);
          this.buf.colors.push((col >> 16 & 255) / 255, (col >> 8 & 255) / 255, (col & 255) / 255, emit);
          this.buf.uvs.push(u, v);
        };
        _proto.face = function face(pts, col, normal, emit, normals) {
          var _this = this;
          if (emit === void 0) {
            emit = 0;
          }
          this.reserve(pts.length);
          var base = this.buf.positions.length / 3;
          var n = normal || norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
          pts.forEach(function (p, i) {
            return _this.vertex(p, normals ? normals[i] : n, col, typeof emit === 'number' ? emit : emit[i]);
          });
          for (var i = 1; i < pts.length - 1; i++) this.buf.indices.push(base, base + i, base + i + 1);
        };
        _proto.box = function box(x, y, z, w, h, d, col, emit) {
          if (emit === void 0) {
            emit = 0;
          }
          var a = x - w / 2,
            b = x + w / 2,
            c = y - h / 2,
            e = y + h / 2,
            f = z - d / 2,
            g = z + d / 2;
          this.face([[a, c, g], [b, c, g], [b, e, g], [a, e, g]], col, [0, 0, 1], emit);
          this.face([[b, c, f], [a, c, f], [a, e, f], [b, e, f]], col, [0, 0, -1], emit);
          this.face([[a, c, f], [a, c, g], [a, e, g], [a, e, f]], col, [-1, 0, 0], emit);
          this.face([[b, c, g], [b, c, f], [b, e, f], [b, e, g]], col, [1, 0, 0], emit);
          this.face([[a, e, g], [b, e, g], [b, e, f], [a, e, f]], col, [0, 1, 0], emit);
          this.face([[a, c, f], [b, c, f], [b, c, g], [a, c, g]], col, [0, -1, 0], emit);
        }
        /** Rings specified as [y, radiusX, radiusZ, offsetX?, offsetZ?]. */;
        _proto.lathe = function lathe(x, y, z, rings, col, sides, emit) {
          var _this2 = this;
          if (sides === void 0) {
            sides = 14;
          }
          if (emit === void 0) {
            emit = 0;
          }
          var required = rings.length * (sides + 1);
          this.reserve(required);
          var base = this.buf.positions.length / 3;
          rings.forEach(function (r, j) {
            var prev = rings[Math.max(j - 1, 0)],
              next = rings[Math.min(j + 1, rings.length - 1)];
            for (var i = 0; i <= sides; i++) {
              var a = i / sides * TAU,
                cs = Math.cos(a),
                sn = Math.sin(a);
              var n = norm([cs * (next[0] - prev[0]) / (r[1] || .01), -(next[1] - prev[1]) / (r[1] || .01), sn * (next[0] - prev[0]) / (r[2] || .01)]);
              _this2.vertex([x + cs * r[1] + (r[3] || 0), y + r[0], z + sn * r[2] + (r[4] || 0)], n, col, emit);
              if (j > 0 && i > 0) {
                var k = base + j * (sides + 1) + i;
                _this2.buf.indices.push(k, k - 1, k - sides - 2, k, k - sides - 2, k - sides - 1);
              }
            }
          });
        };
        _proto.oval = function oval(x, y, z, rx, ry, rz, col, sides, lats, emit) {
          if (sides === void 0) {
            sides = 12;
          }
          if (lats === void 0) {
            lats = 7;
          }
          if (emit === void 0) {
            emit = 0;
          }
          var rings = [];
          for (var j = 0; j <= lats; j++) {
            var a = -Math.PI / 2 + j * Math.PI / lats;
            rings.push([Math.sin(a) * ry, Math.cos(a) * rx, Math.cos(a) * rz]);
          }
          this.lathe(x, y, z, rings, col, sides, emit);
        };
        _proto.rod = function rod(a, b, r, col, sides, emit, end) {
          if (sides === void 0) {
            sides = 7;
          }
          if (emit === void 0) {
            emit = 0;
          }
          if (end === void 0) {
            end = r;
          }
          var dir = norm(sub(b, a)),
            u = norm(cross(dir, Math.abs(dir[1]) > .9 ? [1, 0, 0] : [0, 1, 0])),
            v = cross(dir, u);
          this.reserve(2 * (sides + 1));
          var base = this.buf.positions.length / 3;
          for (var i = 0; i <= sides; i++) {
            var angle = i / sides * TAU,
              n = add(scale(u, Math.cos(angle)), scale(v, Math.sin(angle)));
            this.vertex(add(a, scale(n, r)), n, col, emit);
            this.vertex(add(b, scale(n, end)), n, col, emit);
            if (i) {
              var k = base + i * 2;
              this.buf.indices.push(k - 2, k - 1, k + 1, k - 2, k + 1, k);
            }
          }
        };
        _proto.sprite = function sprite(p, r, col, opacity, tag) {
          if (tag === void 0) {
            tag = 0;
          }
          this.reserve(4);
          var base = this.buf.positions.length / 3;
          for (var _i = 0, _arr = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; _i < _arr.length; _i++) {
            var uv = _arr[_i];
            this.vertex(p, [r * this.s, tag, 0], col, opacity, uv[0], uv[1]);
          }
          this.buf.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
        };
        _proto.wash = function wash(p, right, up, col, opacity) {
          this.reserve(4);
          var base = this.buf.positions.length / 3;
          for (var _i2 = 0, _arr2 = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; _i2 < _arr2.length; _i2++) {
            var _arr2$_i = _arr2[_i2],
              u = _arr2$_i[0],
              v = _arr2$_i[1];
            this.vertex(add(p, add(scale(right, u), scale(up, v))), [0, 1, 0], col, opacity, u, v);
          }
          this.buf.indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
        };
        _proto.mount = function mount(parent, name, mat, owned) {
          var group = new Node(name);
          group.parent = parent;
          for (var _iterator = _createForOfIteratorHelperLoose(this.chunks), _step; !(_step = _iterator()).done;) {
            var part = _step.value;
            if (!part.positions.length) continue;
            var n = new Node(name + ' batch');
            n.parent = group;
            var mesh = utils.createMesh(part, undefined, {
              calculateBounds: true
            });
            owned.push(mesh);
            var _r = n.addComponent(MeshRenderer);
            _r.mesh = mesh;
            _r.setSharedMaterial(mat, 0);
          }
          return group;
        };
        return Craft;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Online.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Practice.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _extends, _asyncToGenerator, _regeneratorRuntime, cclegacy, movePlayer, WALK, spawn;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _extends = module.extends;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      movePlayer = module.movePlayer;
      WALK = module.WALK;
      spawn = module.spawn;
    }],
    execute: function () {
      cclegacy._RF.push({}, "37b01yoRdBFYYUdb7CW6EbM", "Online", undefined);
      // The browser SDK is included in the web template. Never simulate a second, local match on disconnect.
      var Online = exports('Online', /*#__PURE__*/function () {
        function Online(game, walk, align) {
          var _this = this;
          this.slot = 0;
          this.peers = Array.from({
            length: 4
          }, function (_, i) {
            return _extends({}, spawn(i), {
              height: 0,
              level: 0,
              visible: false
            });
          });
          this.status = '正在连接球场…';
          this.room = void 0;
          this.last = void 0;
          this.age = 0;
          this.retry = 0;
          this.alive = false;
          this.sentYaw = 0;
          this.sentX = 0;
          this.sentZ = 0;
          this.heartbeat = 0;
          this.kickId = 0;
          this.onKickResult = function () {};
          this.start = function () {
            if (_this.alive) return;
            _this.alive = true;
            _this.join();
          };
          this.stop = function () {
            _this.alive = false;
            clearTimeout(_this.retry);
            var r = _this.room;
            _this.room = null;
            _this.last = undefined;
            r == null || r.leave();
          };
          this.game = game;
          this.walk = walk;
          this.align = align;
        }
        var _proto = Online.prototype;
        _proto.join = /*#__PURE__*/function () {
          var _join = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
            var _this2 = this;
            var sdk, local, client, room;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  sdk = window.Colyseus;
                  if (sdk) {
                    _context.next = 4;
                    break;
                  }
                  this.status = '请通过网页版进入球场';
                  return _context.abrupt("return");
                case 4:
                  local = ['localhost', '127.0.0.1'].includes(location.hostname);
                  client = new sdk.Client(local ? 'ws://127.0.0.1:2568' : 'wss://82.156.66.52');
                  _context.prev = 6;
                  _context.next = 9;
                  return client.joinById('pinefall');
                case 9:
                  room = _context.sent;
                  if (this.alive) {
                    _context.next = 13;
                    break;
                  }
                  room.leave();
                  return _context.abrupt("return");
                case 13:
                  this.room = room;
                  if (room.reconnection) room.reconnection.enabled = false;
                  room.onMessage('kickResult', function (_ref) {
                    var id = _ref[0],
                      hit = _ref[1];
                    if (_this2.room === room && id === _this2.kickId) _this2.onKickResult(hit);
                  });
                  room.onMessage('frame', function (frame) {
                    if (_this2.room === room) _this2.frame(frame);
                  });
                  room.onLeave(function () {
                    if (_this2.room !== room) return;
                    _this2.room = null;
                    _this2.last = undefined;
                    _this2.wait(false);
                  });
                  _context.next = 23;
                  break;
                case 20:
                  _context.prev = 20;
                  _context.t0 = _context["catch"](6);
                  this.wait(/locked|full|满员/i.test(String(_context.t0)));
                case 23:
                case "end":
                  return _context.stop();
              }
            }, _callee, this, [[6, 20]]);
          }));
          function join() {
            return _join.apply(this, arguments);
          }
          return join;
        }();
        _proto.wait = function wait(full) {
          var _this3 = this;
          this.peers.forEach(function (p) {
            return p.visible = false;
          });
          this.game.player.carry = false;
          this.game.other.carry = false;
          this.status = full ? '球场已满 · 自动等位中' : '连接中断 · 正在重连';
          if (this.alive) this.retry = window.setTimeout(function () {
            return _this3.join();
          }, 3000);
        };
        _proto.frame = function frame(f) {
          var _this4 = this;
          var g = this.game;
          this.slot = f.slot;
          var me = f.players[this.slot];
          var reset = !this.last || this.last.reset !== f.reset;
          if (reset || Math.hypot(me.x - g.player.x, me.z - g.player.z) > 2 || me.level !== this.walk.level) {
            Object.assign(g.player, me);
            Object.assign(g.ball, f.ball);
            this.walk.level = me.level;
            this.walk.height = me.height;
            if (reset) this.align(this.slot);
          }
          g.player.carry = me.carry;
          g.player.cooldown = me.cooldown;
          this.peers.forEach(function (p, i) {
            var q = f.players[i];
            if (q && (!p.visible || reset || Math.hypot(q.x - p.x, q.z - p.z) > 2)) Object.assign(p, q);
            p.visible = !!q && i !== _this4.slot;
          });
          this.status = ['青衫 07', '红衫 01', '金衫 17', '蓝衫 11'][this.slot] + ' · ' + f.players.filter(Boolean).length + '/4 同场';
          g.score = f.score;
          g.celebration = f.celebration;
          this.last = f;
          this.age = 0;
          for (var _iterator = _createForOfIteratorHelperLoose(f.actions), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              event = _step$value[0],
              power = _step$value[1],
              actor = _step$value[2];
            g.onAction(event, power, actor);
          }
        };
        _proto.send = function send(x, z, shoot, yaw, take, drop, power, aim) {
          if (yaw === void 0) {
            yaw = this.sentYaw;
          }
          if (take === void 0) {
            take = false;
          }
          if (drop === void 0) {
            drop = false;
          }
          if (power === void 0) {
            power = 1;
          }
          if (!this.room) return;
          this.room.send('input', [x, z, shoot, yaw, take, drop, power, shoot ? ++this.kickId : 0, aim != null ? aim : null]);
          this.sentYaw = yaw;
          this.sentX = x;
          this.sentZ = z;
          this.heartbeat = .12;
        };
        _proto.update = function update(dt, x, z, yaw, take, drop, power, aim) {
          var shoot = power > 0;
          this.heartbeat -= dt;
          if (this.heartbeat <= 0 || x !== this.sentX || z !== this.sentZ || shoot || take || drop || this.game.player.carry && yaw !== this.sentYaw) this.send(x, z, shoot, yaw, take, drop, power, aim);
          var f = this.last,
            g = this.game;
          if (!f) return;
          this.age += dt;
          if (this.age > .6) {
            this.status = '等待服务器响应…';
            return;
          }
          var lead = Math.min(this.age, .05),
            mix = 1 - Math.exp(-23 * dt);
          var p = g.player,
            me = f.players[this.slot],
            ox = p.x,
            oz = p.z;
          if (movePlayer(p, x, z, dt, WALK, yaw)) g.onAction('step', Math.hypot(p.vx, p.vz) / g.rules.speed);
          var correct = function correct(a, b, amount) {
            a.x += (b.x + b.vx * lead - a.x) * amount;
            a.z += (b.z + b.vz * lead - a.z) * amount;
            // A delayed snapshot should not pull a live local turn back toward the old heading.
            if (a !== p || !x && !z && !p.carry) {
              var d = b.angle - a.angle;
              a.angle += Math.atan2(Math.sin(d), Math.cos(d)) * amount;
            }
            a.kick = b.kick;
          };
          correct(p, me, 1 - Math.exp(-12 * dt));
          this.walk.resolveMatch(p, ox, oz);
          this.peers.forEach(function (peer, i) {
            var q = f.players[i];
            if (!q || !peer.visible) return;
            correct(peer, q, mix);
            peer.vx = q.vx;
            peer.vz = q.vz;
            peer.stride = q.stride;
            peer.carry = q.carry;
            peer.height += (q.height - peer.height) * mix;
          });
          var b = g.ball,
            t = f.ball;
          b.vx = t.vx;
          b.vy = t.vy;
          b.vz = t.vz;
          b.x += (t.x + t.vx * lead - b.x) * mix;
          b.z += (t.z + t.vz * lead - b.z) * mix;
          b.y += (Math.max(g.rules.radius, t.y + t.vy * lead) - b.y) * mix;
        };
        return Online;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Park.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Walk.ts', './ClubSedan.ts', './Summit.ts', './Meshcraft.ts', './Village.ts', './Practice.ts'], function (exports) {
  var _inheritsLoose, _createForOfIteratorHelperLoose, cclegacy, Node, Walk, parkSedan, ornament, arrival, Craft, random, goal, SUMMIT, clamp;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
    }, function (module) {
      Walk = module.Walk;
    }, function (module) {
      parkSedan = module.parkSedan;
    }, function (module) {
      ornament = module.ornament;
      arrival = module.arrival;
    }, function (module) {
      Craft = module.Craft;
      random = module.random;
    }, function (module) {
      goal = module.goal;
    }, function (module) {
      SUMMIT = module.SUMMIT;
      clamp = module.clamp;
    }],
    execute: function () {
      cclegacy._RF.push({}, "4a7b2Qmm/JAeL/OX87+R9NQ", "Park", undefined);
      var bytes = function bytes(s) {
        var raw = atob(s),
          a = new Uint8Array(raw.length);
        for (var i = 0; i < a.length; i++) a[i] = raw.charCodeAt(i);
        return a;
      };
      // Convert the B survey to the existing simulation basis. Pitch long axis = Z.
      var Park = exports('Park', /*#__PURE__*/function (_Walk) {
        _inheritsLoose(Park, _Walk);
        function Park(root, m, owned, site) {
          var _this;
          _this = _Walk.call(this, site) || this;
          _this.groups = new Map();
          _this.time = 0;
          _this.site = site;
          var data = site;
          for (var _iterator = _createForOfIteratorHelperLoose(data.batches), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              g = _step$value[0],
              v = _step$value[1],
              t = _step$value[2];
            if (g === 1) continue;
            var _a2 = new DataView(bytes(v).buffer),
              mesh = new Craft(),
              part = mesh.chunks[0];
            var dy = g <= 0 || g >= 10 ? 3.92 : 0;
            for (var _i12 = 0; _i12 < _a2.byteLength; _i12 += 13) {
              part.positions.push(-_a2.getInt16(_i12 + 4, true) / 80 - (dy ? 3 : 0), _a2.getInt16(_i12 + 2, true) / 80 + dy, _a2.getInt16(_i12, true) / 80);
              part.normals.push(-_a2.getInt8(_i12 + 8) / 127, _a2.getInt8(_i12 + 7) / 127, _a2.getInt8(_i12 + 6) / 127);
              if (g <= -3) part.colors.push((_a2.getInt8(_i12 + 9) + 128) / 255, _a2.getUint8(_i12 + 10) / 255, _a2.getUint8(_i12 + 11) / 255, _a2.getUint8(_i12 + 12) / 255);else if (g === -1) part.colors.push(.39, .62, .69, .34);else if (g >= 10) part.colors.push(.63, 1, .76, 1);else for (var _j2 = 9; _j2 < 13; _j2++) part.colors.push(_a2.getUint8(_i12 + _j2) / 255);
              part.uvs.push(g <= -3 ? -g : 0, 0);
            }
            part.indices = Array.from(new Uint16Array(bytes(t).buffer));
            var node = _this.groups.get(g);
            if (!node) {
              node = new Node(g <= -3 ? 'Park paving' : g === -2 ? 'Stencilled roofs' : g === -1 ? 'Curved glass' : g === 0 ? 'Summit park' : g === 1 ? 'Ornament' : g < 10 ? 'Gondola' : 'Entry lamp');
              node.parent = root;
              _this.groups.set(g, node);
            }
            mesh.mount(node, 'C', g <= -3 ? m.paving : g === -1 ? m.glazing : g === -2 ? m.roofs : m.solid, owned);
          }
          var globe = new Node('Ornament');
          globe.parent = root;
          _this.groups.set(1, globe);
          ornament(globe, m, owned);
          var _data$globe = data.globe,
            x = _data$globe[0],
            y = _data$globe[1],
            z = _data$globe[2];
          _this.groups.get(1).setPosition(-z - 3, y + 3.92, x);
          var sky = new Craft(),
            field = new Craft(),
            snow = new Craft(),
            lights = new Craft(),
            r = random(514);
          sky.box(0, 0, 0, 640, 520, 640, 0xffffff);
          sky.mount(root, 'Night sky', m.sky, owned);
          var pitch = new Node('Summit 100 x 52');
          pitch.parent = root;
          pitch.setPosition(5, 0, 5);
          var w = SUMMIT.halfWidth + .3,
            l = SUMMIT.halfLength + .3;
          field.face([[-w, 0, -l], [-w, 0, l], [w, 0, l], [w, 0, -l]], 0xffffff, [0, 1, 0]);
          field.mount(pitch, 'Snow pitch', m.field, owned);
          var frames = new Craft();
          for (var _i = 0, _arr = [-1, 1]; _i < _arr.length; _i++) {
            var s = _arr[_i];
            goal(frames, s, SUMMIT);
          }
          frames.mount(pitch, 'Goal frames and nets', m.nearGoal, owned);
          for (var i = 0; i < 3700; i++) snow.sprite([(r() - .5) * 130, r() * 15, r() * 142 - 56], .015 + r() * .037, 0xe1efff, .3 + r() * .45, 1);
          snow.mount(root, 'Flurries', m.flakes, owned);
          for (var _i2 = 0, _arr2 = [-1, 1]; _i2 < _arr2.length; _i2++) {
            var _s = _arr2[_i2];
            for (var _i3 = 0; _i3 < 88; _i3++) {
              var _x = _s * (151 + r() * 42),
                _z = r() * 195 - 98,
                h = 5 + r() * 27;
              lights.box(_x, h / 2 - 11, _z, 5, h, 4, 0x263651);
              // Distant lit windows are only visible from the mountain side.
              for (var j = 0; j < 12; j++) {
                var a = _x - _s * 2.58,
                  b = h * r() - 11,
                  d = _z + r() * 3 - 1.5;
                lights.face([[a, b - .24, d - .265], [a, b + .24, d - .265], [a, b + .24, d + .265], [a, b - .24, d + .265]], 0xffcf85, [-_s, 0, 0], .98);
              }
            }
          }
          for (var _i4 = 0; _i4 < 29; _i4++) {
            var _a = (_i4 / 28 - .5) * 2.4;
            lights.oval(-34.46 - (_a > 0 ? 6.3 : 6.566) * (1 - Math.cos(_a)), 10.72 + 17.2 * Math.cos(_a), 22.6 * Math.sin(_a), .14, .14, .14, 0xffd38e, 6, 4, 1);
          }
          var halos = new Craft();
          halos.sprite([-46.2, 21.65, -36.6], 4.48, 0xffb33d, .72, -1);
          halos.sprite([-46.2, 21.65, -36.6], 2.49, 0xffdb72, .43, -1);
          arrival(root, m, owned, halos);
          parkSedan(root, m.sedan, owned);
          for (var _i5 = 0, _arr3 = [-1, 1]; _i5 < _arr3.length; _i5++) {
            var _s2 = _arr3[_i5];
            for (var _i6 = 0, _arr4 = [52.4, 58.65]; _i6 < _arr4.length; _i6++) {
              var _z2 = _arr4[_i6];
              var _y = 6.49 + (_z2 - 52) * .9 / 7;
              halos.sprite([-_z2 - 3, _y, _s2 * 3.14], 1.18, 0xffb456, .47);
              halos.sprite([-_z2 - 3, _y, _s2 * 3.14], .41, 0xffe1a1, .56);
            }
            for (var _i7 = 0, _arr5 = [59, 79]; _i7 < _arr5.length; _i7++) {
              var _z3 = _arr5[_i7];
              for (var _j = 0; _j < 3; _j++) halos.sprite([-_z3 - 3, 6.85, _s2 * (4 + 6.4 * _j)], .78, 0xffb45e, .46);
            }
          }
          // A single continuous amber festoon on the inside of the entrance rail.
          // The ground lights run only along the two ramp edges.
          var detail = new Craft();
          for (var _i8 = 0, _arr6 = [-1, 1]; _i8 < _arr6.length; _i8++) {
            var side = _arr6[_i8];
            var f = function f(i) {
              return 6.63 - .44 * Math.sin(Math.PI * (i % 12) / 12);
            };
            for (var _i9 = 0; _i9 < 48; _i9++) {
              var _z4 = side * (4 + _i9 * 16 / 48);
              detail.rod([-62.14, f(_i9), _z4], [-62.14, f(_i9 + 1), _z4 + side * 16 / 48], .018, 0x183441, 5);
              if (_i9 % 2) continue;
              detail.rod([-62.14, f(_i9), _z4], [-62.14, f(_i9) - .086, _z4], .031, 0x9a7845, 6);
              var tone = _i9 % 6 === 0 ? 0xffab48 : 0xffe095;
              detail.oval(-62.14, f(_i9) - .13, _z4, .057, .083, .057, tone, 7, 4, 1);
              halos.sprite([-62.21, f(_i9) - .13, _z4], .35, tone, .48);
            }
          }
          // Gatehouse reveals, window sill, lower cladding and a warm ticket window.
          detail.box(-77.865, 5.92, -5.4, .27, .104, 3.14, 0x243848);
          for (var _i10 = 0; _i10 < 13; _i10++) detail.box(-77.929, 5.373, -6.77 + _i10 * .228, .071, .89, .089, 0x286478);
          for (var _i11 = 0; _i11 < 3; _i11++) {
            detail.box(-77.912, 6.83, -5.4 + _i11 * .962 - .962, .051, .043, .91, 0x5e5049);
            detail.box(-77.907, 6.51, -5.4 + _i11 * .962 - .962, .045, 1.19, .04, 0x524634);
          }
          detail.box(-77.740, 6.11, -5.43, .244, .31, .38, 0x254251);
          detail.box(-77.606, 6.14, -5.43, .037, .14, .26, 0x4fcaaa, .82);
          detail.box(-77.813, 5.04, -5.4, .12, .25, 3.08, 0x172e43);
          halos.sprite([-77.530, 6.71, -5.4], 1.87, 0xffac58, .17);
          detail.mount(root, 'Arrival finishes', m.solid, owned);
          halos.mount(root, 'Entry lanterns', m.glow, owned);
          lights.mount(root, 'Ridge lights', m.solid, owned);
          _this.animate(0);
          return _this;
        }
        var _proto = Park.prototype;
        _proto.animate = function animate(dt) {
          this.time += dt;
          this.groups.get(1).setRotationFromEuler(0, this.time * 11, 0);
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.groups), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              g = _step2$value[0],
              n = _step2$value[1];
            if (g >= 10) {
              n.active = (this.time * 6 - g + 100) % 10 < 2.3;
              continue;
            }
            if (g < 2) continue;
            var u = (this.time + (g - 2) * 12) % 72 / 36,
              k = clamp((u % 1 * 36 - 3) / 33, 0, 1);
            // Keep cabins apart at the platforms. Ease only through the first/last 10%.
            var travel = k < .1 ? k * k / .18 : k > .9 ? 1 - (1 - k) * (1 - k) / .18 : (k - .05) / .9;
            var nSteps = this.site.route.length - 1,
              f = (Math.floor(u) + travel) * nSteps / 2,
              i = Math.floor(f) % nSteps;
            var a = this.site.route[i],
              b = this.site.route[i + 1],
              t = f - Math.floor(f);
            n.setPosition(-a[2] - 3 - (b[2] - a[2]) * t, a[1] + 3.92 + (b[1] - a[1]) * t, a[0] + (b[0] - a[0]) * t);
            n.setRotationFromEuler(0, -Math.atan2(b[2] - a[2], b[0] - a[0]) * 180 / Math.PI, 0);
          }
        };
        _proto.camera = function camera(p, eye, pivot) {
          var _this2 = this;
          var y = this.height + pivot;
          // A parked cabin can cross the shoulder camera before the player reaches it.
          // Use the moving local box (including the near plane margin), not a fixed station blocker.
          var limit = 1;
          var _loop = function _loop() {
              var car = _this2.groups.get(id);
              if (!car) return 0; // continue
              car.active = true;
              var center = car.position,
                dx = p.x - center.x,
                dz = p.z - center.z;
              if (dx * dx + dz * dz > 36 || Math.abs(y - center.y + 2.64) > 5) return 0; // continue
              var _car$rotation = car.rotation,
                w = _car$rotation.w,
                sy = _car$rotation.y,
                c = 1 - 2 * sy * sy,
                s = 2 * w * sy;
              var inside = function inside(x, h, z) {
                return Math.abs(c * x - s * z) < 1.52 && Math.abs(s * x + c * z) < 1.77 && Math.abs(h - center.y + 2.64) < 1.58;
              };
              if (inside(dx, y, dz)) {
                car.active = false;
                return 0; // continue
              }

              for (var _i13 = 1; _i13 <= 22; _i13++) {
                var _t = _i13 / 22;
                if (inside(dx + (eye.x - p.x) * _t, y + (eye.y - y) * _t, dz + (eye.z - p.z) * _t)) {
                  limit = Math.min(limit, (_i13 - 1) / 22);
                  break;
                }
              }
            },
            _ret;
          for (var id = 2; id < 8; id++) {
            _ret = _loop();
            if (_ret === 0) continue;
          }
          for (var i = 1; i <= 22; i++) {
            var t = i / 22,
              x = p.x + (eye.x - p.x) * t,
              z = p.z + (eye.z - p.z) * t,
              h = y + (eye.y - y) * t;
            var f = this.floor(x, z, this.level),
              deck = this.floor(x, z, 2);
            var portal = this.level === 0 && this.height < .2 && x < -24 && this.floor(x, z, 1) > -100;
            var wall = portal ? h > 3.23 : this.level === 1 ? x < -24 && (f < -100 || h > 3.23) : this.level === 0 && f < -100 && h < 8.6 || f > h - .16 || deck > 0 && h > deck - .99 && h < deck + .14;
            var shop = this.level === 0 && (z < 0 ? Math.abs(z + 17) < 10.5 : z > 8 && z < 39) && x < -38.8 && x > -54;
            var lintel = shop && Math.abs(x + (z > 0 ? 40.6 : 40.84)) < .36 && h > 7.13;
            if (t > limit || wall || lintel || shop && h > 7.69 && this.inStore(z, -x - 3)) {
              var q = Math.max(.04, (i - 1) / 22);
              eye.set(p.x + (eye.x - p.x) * q, y + (eye.y - y) * q, p.z + (eye.z - p.z) * q);
              return q;
            }
          }
          return 1;
        };
        return Park;
      }(Walk));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Practice.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _extends, _createForOfIteratorHelperLoose, cclegacy;
  return {
    setters: [function (module) {
      _extends = module.extends;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports({
        aimAlongRay: aimAlongRay,
        inReach: inReach,
        kickDirection: kickDirection,
        movePlayer: movePlayer,
        pitchDepth: pitchDepth,
        spawn: spawn
      });
      cclegacy._RF.push({}, "ce7edMaPkJJJI0eq8oR0HIo", "Practice", undefined);
      /** Distances are in metres. The independent ball and player advance at 120 Hz. */
      var TUNE = exports('TUNE', {
        seed: 122419,
        step: 1 / 120,
        halfWidth: 9,
        halfLength: 14,
        boardInset: .65,
        goalHalf: 2.15,
        crossbar: 2.25,
        depth: 1.5,
        post: .072,
        radius: .285,
        speed: 6.1,
        acceleration: 5.5,
        groundFriction: 5.2,
        stopRatio: 80 / 250,
        touchSpeed: 7.2,
        touchInterval: .14,
        reach: 1.48,
        shot: 18.4,
        loft: 4.45,
        gravity: 13.8,
        friction: 2.75,
        bounce: .43
      });
      var clamp = exports('clamp', function clamp(n, a, b) {
        return Math.min(b, Math.max(a, n));
      });
      var FIELD = exports('FIELD', _extends({}, TUNE, {
        halfWidth: 18,
        halfLength: 28,
        shot: 16,
        gravity: 7
      }));
      var SUMMIT = exports('SUMMIT', _extends({}, FIELD, {
        halfWidth: 26,
        halfLength: 50,
        goalHalf: 3.3,
        crossbar: 2.9
      }));
      var WALK = exports('WALK', _extends({}, FIELD, {
        halfWidth: 100,
        halfLength: 100
      }));
      var CONTROL = exports('CONTROL', {
        autoScale: .8,
        cooldown: .6,
        speed: .9,
        height: .6,
        chargeMs: 850,
        minPower: .15,
        quick: .62,
        loose: 1.85
      });
      var AIM = exports('AIM', {
        ceiling: 20,
        fallback: 30,
        maxElevation: 75 * Math.PI / 180,
        inherit: .32
      });
      var onPitch = exports('onPitch', function onPitch(p) {
        return Math.abs(p.x) <= FIELD.halfWidth && Math.abs(p.z) <= FIELD.halfLength;
      });

      // Use the exit face, not the entry face: the shoulder camera may be outside.
      function pitchDepth(o, d, field) {
        if (field === void 0) {
          field = FIELD;
        }
        var exit = function exit(v, dir, limit) {
          return Math.abs(dir) < 1e-7 ? Infinity : (Math.sign(dir) * limit - v) / dir;
        };
        return Math.max(0, Math.min(exit(o.x, d.x, field.halfWidth), exit(o.z, d.z, field.halfLength), d.y > 0 ? (AIM.ceiling - o.y) / d.y : d.y < 0 ? -o.y / d.y : Infinity));
      }

      // A near wall can sit between the camera and the ball. Extend along the same
      // ray (including its slope) instead of inheriting a false upward angle.
      function aimAlongRay(o, d, ball, depth) {
        var horizontal = Math.hypot(d.x, d.z);
        if (horizontal > 1e-5) {
          var toBall = ((ball.x - o.x) * d.x + (ball.z - o.z) * d.z) / horizontal;
          depth = Math.max(depth, (toBall + 2) / horizontal);
        }
        return [o.x + d.x * depth, o.y + d.y * depth, o.z + d.z * depth];
      }

      // Apply parallax from the actual ball at contact, guarding against network drift.
      function kickDirection(ball, yaw, aim) {
        var fx = -Math.sin(yaw),
          fz = -Math.cos(yaw);
        if (!aim) return {
          x: fx,
          y: 0,
          z: fz
        };
        var x = aim[0] - ball.x,
          z = aim[2] - ball.z;
        var forward = x * fx + z * fz;
        var pad = Math.max(0, 2 - forward);
        x += pad * fx;
        z += pad * fz;
        var flat = Math.hypot(x, z);
        var elevation = clamp(Math.atan2(aim[1] - ball.y, flat), 0, AIM.maxElevation);
        var scale = Math.cos(elevation) / flat;
        return {
          x: x * scale,
          y: Math.sin(elevation),
          z: z * scale
        };
      }
      function inReach(p, b, scale) {
        if (scale === void 0) {
          scale = 1;
        }
        var x = b.x - p.x,
          z = b.z - p.z,
          d = Math.hypot(x, z);
        var front = -(x * Math.sin(p.angle) + z * Math.cos(p.angle)) / (d || 1);
        // Measure reach to the surface of the ball, from the player's centre.
        return d <= TUNE.radius + scale * (.75 + front * (front > 0 ? .32 : .25)) && b.y <= CONTROL.height && Math.hypot(b.vx, b.vy, b.vz) <= 12;
      }
      function spawn(id, duo) {
        if (duo === void 0) {
          duo = true;
        }
        return {
          x: id === 1 ? 1.55 : 0,
          z: duo ? id === 1 ? -7.1 : 5.25 : 5.6,
          vx: 0,
          vz: 0,
          angle: id === 1 ? Math.PI : 0,
          stride: 0,
          kick: 0,
          shotWait: 0,
          touchWait: 0,
          carry: false,
          autoBlocked: false,
          cooldown: 0,
          buffer: 0,
          deflect: 0
        };
      }
      // The client predicts locomotion only. Contacts and goals run once on the server.
      function movePlayer(p, ix, iz, dt, t, yaw) {
        if (t === void 0) {
          t = FIELD;
        }
        if (yaw === void 0) {
          yaw = p.angle;
        }
        // Predict longer render frames in steps no larger than the server tick.
        var count = Math.max(1, Math.ceil(dt / t.step));
        var stepped = false;
        for (var _i = 0; _i < count; _i++) if (groundStep(p, ix, iz, dt / count, t, yaw)) stepped = true;
        return stepped;
      }
      function groundStep(p, ix, iz, dt, t, yaw) {
        var limit = t.speed * (p.carry ? CONTROL.speed : 1);
        var len = Math.hypot(ix, iz),
          input = Math.min(1, len);
        // Source ground movement: friction applies even while accelerating.
        var before = Math.hypot(p.vx, p.vz);
        if (before > 0) {
          var drop = Math.max(before, t.speed * t.stopRatio) * t.groundFriction * dt;
          if (drop >= before) p.vx = p.vz = 0;else {
            var keep = 1 - drop / before;
            p.vx *= keep;
            p.vz *= keep;
          }
        }
        if (input) {
          var dx = ix / len,
            dz = iz / len,
            wish = limit * input;
          var along = p.vx * dx + p.vz * dz;
          var push = clamp(wish - along, 0, t.acceleration * wish * dt);
          p.vx += dx * push;
          p.vz += dz * push;
        }
        // Keep the cap on lateral turns and coasting into possession.
        var magnitude = Math.hypot(p.vx, p.vz);
        if (magnitude > limit) {
          p.vx *= limit / magnitude;
          p.vz *= limit / magnitude;
        }
        if (input || p.carry) {
          var da = (p.carry ? yaw : Math.atan2(-ix, -iz)) - p.angle;
          p.angle += clamp(Math.atan2(Math.sin(da), Math.cos(da)), -11 * dt, 11 * dt);
        }
        p.x = clamp(p.x + p.vx * dt, -t.halfWidth - .20, t.halfWidth + .20);
        p.z = clamp(p.z + p.vz * dt, -t.halfLength - .18, t.halfLength + .18);
        var speed = Math.hypot(p.vx, p.vz),
          oldStride = p.stride;
        p.stride += speed * dt * 2.8;
        p.kick = Math.max(0, p.kick - dt);
        p.shotWait -= dt;
        p.touchWait -= dt;
        return Math.floor(oldStride / Math.PI) !== Math.floor(p.stride / Math.PI);
      }
      var Practice = exports('Practice', /*#__PURE__*/function () {
        function Practice(duo, roam) {
          if (duo === void 0) {
            duo = false;
          }
          this.player = spawn(0, false);
          this.other = spawn(1);
          this.players = [this.player, this.other, spawn(2), spawn(3)];
          this.ball = {
            x: 0,
            y: TUNE.radius,
            z: 4.35,
            vx: 0,
            vy: 0,
            vz: 0
          };
          this.score = 0;
          this.celebration = 0;
          this.stuck = 0;
          this.goalSide = 0;
          this.tie = 0;
          this.rules = void 0;
          this.onAction = function () {};
          this.roam = void 0;
          this.roam = roam;
          this.rules = roam ? _extends({}, SUMMIT) : duo ? FIELD : TUNE;
          this.reset();
        }
        var _proto = Practice.prototype;
        _proto.reset = function reset() {
          var duo = this.rules !== TUNE;
          Object.assign(this.player, spawn(0, duo));
          Object.assign(this.other, spawn(1));
          for (var _i2 = 2; _i2 < 4; _i2++) Object.assign(this.players[_i2], spawn(_i2), {
            x: _i2 === 2 ? -2 : 2,
            z: _i2 === 2 ? 5.25 : -7.1,
            angle: _i2 === 2 ? 0 : Math.PI
          });
          Object.assign(this.ball, {
            x: 0,
            z: duo ? 0 : 4.35,
            y: TUNE.radius,
            vx: 0,
            vy: 0,
            vz: 0
          });
          this.goalSide = this.celebration = this.stuck = 0;
          this.onAction('reset', 0);
        };
        _proto.advance = function advance(x, z, shoot, dt) {
          if (dt === void 0) {
            dt = TUNE.step;
          }
          this.advancePair({
            x: x,
            z: z,
            shoot: shoot
          }, null, dt);
        };
        _proto.advancePair = function advancePair(first, second, dt) {
          if (dt === void 0) {
            dt = TUNE.step;
          }
          return this.advanceMany([first, second], dt);
        };
        _proto.advanceMany = function advanceMany(inputs, dt, levels) {
          var _this = this;
          if (dt === void 0) {
            dt = TUNE.step;
          }
          var players = this.players,
            active = inputs.map(function (p, i) {
              return p ? i : -1;
            }).filter(function (i) {
              return i >= 0;
            });
          var playable = function playable(i) {
            return !levels || levels[i] < .16;
          };
          var ball = this.ball;
          var pressing = false;
          var _loop = function _loop() {
            var input = inputs[_i3],
              p = players[_i3];
            if (!input) {
              p.carry = false;
              p.buffer = 0;
              return 1; // continue
            }

            p.cooldown = Math.max(0, p.cooldown - dt);
            p.buffer = Math.max(0, p.buffer - dt);
            p.deflect = Math.max(0, p.deflect - dt);
            if (input.drop || input.shoot) p.buffer = 0;
            // Re-arm only after separation, even when the player turns in place.
            if (Math.hypot(ball.x - p.x, ball.z - p.z) > TUNE.radius + CONTROL.autoScale * 1.07) p.autoBlocked = false;
            if (input.drop) {
              p.carry = false;
              p.autoBlocked = true;
            } else if (input.take && !input.shoot && !p.carry && p.cooldown <= 0 && !_this.goalSide) {
              p.buffer = players.some(function (q) {
                return q !== p && q.carry;
              }) ? dt : .15;
              p.cooldown = CONTROL.cooldown;
            }
            var oldX = p.x,
              oldZ = p.z;
            var stepped = movePlayer(p, input.x, input.z, dt, _this.roam ? WALK : _this.rules, input.yaw);
            if (_this.roam) _this.roam(p, oldX, oldZ, _i3);
            if (stepped) _this.onAction('step', Math.hypot(p.vx, p.vz) / _this.rules.speed, _i3);
            if ((input.x || input.z) && Math.hypot(ball.x - p.x, ball.z - p.z) < 1.05) pressing = true;
          };
          for (var _i3 = 0; _i3 < inputs.length; _i3++) {
            if (_loop()) continue;
          }
          for (var _iterator = _createForOfIteratorHelperLoose(active), _step; !(_step = _iterator()).done;) {
            var _i4 = _step.value;
            for (var _iterator3 = _createForOfIteratorHelperLoose(active), _step3; !(_step3 = _iterator3()).done;) {
              var j = _step3.value;
              if (j <= _i4 || levels && Math.abs(levels[_i4] - levels[j]) > 1.65) continue;
              var a = players[_i4],
                b = players[j],
                dx = b.x - a.x,
                dz = b.z - a.z,
                d = Math.hypot(dx, dz);
              if (d >= .64) continue;
              for (var _i5 = 0, _arr = [_i4, j]; _i5 < _arr.length; _i5++) {
                var k = _arr[_i5];
                var _p = players[k],
                  _x = _p.x,
                  _z = _p.z,
                  f = (k === _i4 ? -1 : 1) * (.64 - d) / 2;
                _p.x += f * (d ? dx / d : 1);
                _p.z += f * (d ? dz / d : 0);
                if (this.roam) this.roam(_p, _x, _z, k);else {
                  var w = this.rules.halfWidth + .2,
                    h = this.rules.halfLength + .18;
                  _p.x = clamp(_p.x, -w, w);
                  _p.z = clamp(_p.z, -h, h);
                }
              }
            }
          }
          var dist = function dist(p) {
            return Math.hypot(p.x - ball.x, p.z - ball.z);
          };
          var order = active.filter(playable),
            owner = players.find(function (p) {
              return p.carry;
            });
          if (owner && (dist(owner) > CONTROL.loose || ball.y > 1 || !order.includes(players.indexOf(owner)))) owner.carry = false;
          var nearest = function nearest(i, j) {
            var diff = dist(players[i]) - dist(players[j]);
            return Math.abs(diff) < .001 ? (i - _this.tie + inputs.length) % inputs.length - (j - _this.tie + inputs.length) % inputs.length : diff;
          };
          if (!this.goalSide) {
            var picks = order.filter(function (i) {
              var p = players[i];
              return p.buffer > 0 && !p.carry && inReach(p, ball) && (!(owner != null && owner.carry) || dist(p) < dist(owner));
            });
            if (this.rules !== TUNE && !picks.length && !(owner != null && owner.carry) && !inputs.some(function (q) {
              return q == null ? void 0 : q.shoot;
            })) picks = order.filter(function (i) {
              var p = players[i];
              return !p.autoBlocked && p.shotWait <= 0 && inReach(p, ball, CONTROL.autoScale);
            });
            if (picks.length) {
              var _picks$sort = picks.sort(nearest),
                win = _picks$sort[0],
                next = _picks$sort[1];
              if (next !== undefined && Math.abs(dist(players[win]) - dist(players[next])) < .001) this.tie = (win + 1) % inputs.length;
              players.forEach(function (p, i) {
                p.buffer = 0;
                p.carry = i === win;
              });
              players[win].deflect = 0;
              players[win].autoBlocked = false;
              ball.vy = Math.min(0, ball.vy);
              ball.vx *= .35;
              ball.vz *= .35;
              this.onAction('touch', .5, win);
            }
          }
          order.sort(function (i, j) {
            return Number(inputs[j].shoot) - Number(inputs[i].shoot) || nearest(i, j);
          });
          var kicker = -1;
          var _loop2 = function _loop2() {
            var i = _step2.value;
            if (_this.contact(players[i], inputs[i], i)) {
              kicker = i;
              if (order.some(function (j) {
                return j !== i && inputs[j].shoot && Math.abs(dist(players[i]) - dist(players[j])) < .001;
              })) _this.tie = (i + 1) % inputs.length;
              return 1; // break
            }
          };

          for (var _iterator2 = _createForOfIteratorHelperLoose(order), _step2; !(_step2 = _iterator2()).done;) {
            if (_loop2()) break;
          }
          var carrier = players.find(function (p) {
            return p.carry;
          });
          if (carrier) {
            if (dist(carrier) > CONTROL.loose) carrier.carry = false;else if (carrier.deflect <= 0) this.dribble(carrier, dt);
          }
          this.roll(dt, pressing);
          if (carrier && (this.goalSide || dist(carrier) > CONTROL.loose)) carrier.carry = false;
          return kicker;
        };
        _proto.dribble = function dribble(p, dt) {
          var b = this.ball,
            x = b.x - p.x,
            z = b.z - p.z;
          var speed = Math.min(1, Math.hypot(p.vx, p.vz) / (this.rules.speed * CONTROL.speed));
          var reach = .81 + speed * (.41 + .055 * Math.sin(2 * p.stride));
          var s = Math.sin(p.angle),
            c = Math.cos(p.angle);
          // Steer along the shortest arc on reversals, never through the avatar.
          var targetX = -s * reach + c * .61,
            targetZ = -c * reach - s * .61;
          var d = Math.hypot(x, z),
            angle = Math.atan2(x, z);
          var arc = Math.atan2(targetX * z - targetZ * x, targetX * x + targetZ * z);
          var next = angle + clamp(arc, -1.05, 1.05);
          var radius = Math.hypot(targetX, targetZ);
          var gain = 1 - Math.exp(-28 * dt);
          var vx = p.vx + 10 * (Math.sin(next) * radius - x),
            vz = p.vz + 10 * (Math.cos(next) * radius - z);
          var change = Math.min(gain, 90 * dt / (Math.hypot(vx - b.vx, vz - b.vz) || 1));
          b.vx += (vx - b.vx) * change;
          b.vz += (vz - b.vz) * change;
          if (d < .67 && d > .001) {
            b.x = p.x + x * .67 / d;
            b.z = p.z + z * .67 / d;
          }
        };
        _proto.contact = function contact(p, input, id) {
          var t = this.rules,
            b = this.ball,
            speed = Math.hypot(p.vx, p.vz);
          var fx = -Math.sin(p.angle),
            fz = -Math.cos(p.angle);
          var dx = b.x - p.x,
            dz = b.z - p.z,
            d = Math.hypot(dx, dz);
          var nx = d > .0001 ? dx / d : fx,
            nz = d > .0001 ? dz / d : fz;
          var facing = nx * fx + nz * fz;
          if (!this.goalSide && input.shoot && p.shotWait <= 0) {
            p.shotWait = .32;
            p.kick = .32;
            if ((p.carry || d < t.reach && facing > .38) && b.y < 1.05) {
              var _input$power, _input$yaw;
              var power = clamp((_input$power = input.power) != null ? _input$power : 1, CONTROL.minPower, 1);
              var dir = kickDirection(b, (_input$yaw = input.yaw) != null ? _input$yaw : p.angle, input.aim);
              var _speed = t.shot * power;
              p.autoBlocked = true;
              for (var _iterator4 = _createForOfIteratorHelperLoose(this.players), _step4; !(_step4 = _iterator4()).done;) {
                var q = _step4.value;
                q.carry = false;
                q.buffer = 0;
              }
              b.vx = dir.x * _speed + p.vx * AIM.inherit;
              b.vz = dir.z * _speed + p.vz * AIM.inherit;
              b.vy = t !== TUNE ? dir.y * _speed : t.loft * power * power;
              p.touchWait = .24;
              this.onAction('shot', power, id);
              return true;
            }
          }
          if (!p.carry && !this.goalSide && d < .67 && b.y < .86) {
            var opponent = this.players.find(function (q) {
              return q.carry;
            });
            if (opponent) opponent.deflect = .26;
            b.x = p.x + nx * .67;
            b.z = p.z + nz * .67;
            var toward = p.vx * nx + p.vz * nz;
            if (toward > .18 && p.touchWait <= 0) {
              var impulse = clamp(toward * 1.08 + .95, 1, t.touchSpeed);
              var aimX = nx * .34 + p.vx / (speed || 1) * .66,
                aimZ = nz * .34 + p.vz / (speed || 1) * .66;
              var aimLength = Math.hypot(aimX, aimZ) || 1;
              b.vx = aimX / aimLength * impulse;
              b.vz = aimZ / aimLength * impulse;
              p.touchWait = t.touchInterval;
              this.onAction('touch', impulse / t.touchSpeed, id);
            } else {
              var into = b.vx * nx + b.vz * nz;
              if (into < 0) {
                b.vx -= into * nx * 1.45;
                b.vz -= into * nz * 1.45;
              }
            }
          }
          return false;
        };
        _proto.roll = function roll(dt, pressing) {
          var t = this.rules,
            b = this.ball;
          var prevZ = b.z,
            prevX = b.x,
            prevY = b.y;
          var air = b.y > t.radius + .008 || b.vy > .08;
          var h = Math.hypot(b.vx, b.vz);
          var drag = Math.max(0, 1 - dt * (air ? .095 : t.friction / (h || .001) + .11));
          b.vx *= drag;
          b.vz *= drag;
          b.vy -= t.gravity * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.z += b.vz * dt;
          if (b.y <= t.radius) {
            if (b.vy < -1.6) this.onAction('bounce', Math.min(1, -b.vy / 6));
            b.y = t.radius;
            b.vy = b.vy < -.8 ? -b.vy * t.bounce : 0;
          }
          if (this.goalSide) {
            this.celebration -= dt;
            var end = t.halfLength + t.depth - t.radius;
            if (b.z * this.goalSide > end) {
              b.z = end * this.goalSide;
              b.vz *= -.18;
            }
            if (Math.abs(b.x) > t.goalHalf - t.radius) {
              b.x = Math.sign(b.x) * (t.goalHalf - t.radius);
              b.vx *= -.23;
            }
            if (this.celebration <= 0) this.reset();
            return;
          }
          var side = Math.sign(b.z) || 1;
          if (Math.abs(Math.abs(b.z) - t.halfLength) < t.radius + t.post + .20) {
            var line = side * t.halfLength;
            for (var _i6 = 0, _arr2 = [-t.goalHalf, t.goalHalf]; _i6 < _arr2.length; _i6++) {
              var _x2 = _arr2[_i6];
              this.hitFrame(_x2, clamp(b.y, 0, t.crossbar), line);
            }
            this.hitFrame(clamp(b.x, -t.goalHalf, t.goalHalf), t.crossbar, line);
          }
          var gate = t.halfLength + t.radius;
          if (prevZ * side < gate && b.z * side >= gate) {
            var f = (gate * side - prevZ) / (b.z - prevZ);
            if (Math.abs(prevX + (b.x - prevX) * f) < t.goalHalf - t.radius && prevY + (b.y - prevY) * f < t.crossbar - t.radius) {
              this.goalSide = side;
              this.score++;
              this.celebration = 1.55;
              this.onAction('goal', side);
              return;
            }
          }
          var xLimit = t.halfWidth + t.boardInset - t.radius;
          var zLimit = t.halfLength + t.boardInset - t.radius;
          if (b.y < .88 && Math.abs(b.x) > xLimit && Math.abs(prevX) <= xLimit + .02) {
            b.x = Math.sign(b.x) * xLimit;
            b.vx *= -.64;
            if (Math.abs(b.vx) > 1) this.onAction('bounce', .5);
          }
          if (b.y < .88 && Math.abs(b.z) > zLimit && Math.abs(b.x) >= t.goalHalf - t.radius && Math.abs(prevZ) <= zLimit + .02) {
            b.z = side * zLimit;
            b.vz *= -.6;
            if (Math.abs(b.vz) > 1) this.onAction('bounce', .5);
          }
          var againstBoard = (Math.abs(b.x) > xLimit - .11 || Math.abs(b.z) > zLimit - .11) && pressing;
          var pinned = againstBoard && Math.hypot(b.x - prevX, b.z - prevZ) < dt * .32;
          var stranded = Math.abs(b.x) > xLimit + .03 || Math.abs(b.z) > zLimit + .03 || Math.abs(b.x) >= xLimit - .15 && Math.abs(b.z) >= zLimit - .15;
          this.stuck = pinned || stranded && h < .35 ? this.stuck + dt : 0;
          if (!Number.isFinite(b.x + b.y + b.z) || Math.abs(b.x) > t.halfWidth + 2.2 || Math.abs(b.z) > t.halfLength + t.depth + .8 || this.stuck > 1.3) this.reset();
        };
        _proto.hitFrame = function hitFrame(x, y, z) {
          var b = this.ball,
            dx = b.x - x,
            dy = b.y - y,
            dz = b.z - z,
            distance = Math.hypot(dx, dy, dz);
          var limit = this.rules.radius + this.rules.post;
          if (distance >= limit || distance < .00001) return;
          var nx = dx / distance,
            ny = dy / distance,
            nz = dz / distance;
          b.x = x + nx * limit;
          b.y = y + ny * limit;
          b.z = z + nz * limit;
          var dot = b.vx * nx + b.vy * ny + b.vz * nz;
          if (dot < 0) {
            b.vx -= 1.66 * dot * nx;
            b.vy -= 1.66 * dot * ny;
            b.vz -= 1.66 * dot * nz;
            if (dot < -1) this.onAction('post', Math.min(1, -dot / 12));
          }
        };
        return Practice;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Scoreboard.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, view, Color, ResolutionPolicy, Canvas, Camera, Layers, Node, UITransform, Graphics, Label;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      view = module.view;
      Color = module.Color;
      ResolutionPolicy = module.ResolutionPolicy;
      Canvas = module.Canvas;
      Camera = module.Camera;
      Layers = module.Layers;
      Node = module.Node;
      UITransform = module.UITransform;
      Graphics = module.Graphics;
      Label = module.Label;
    }],
    execute: function () {
      cclegacy._RF.push({}, "9a1e3V9E9JBnLSDOHpXM6HP", "Scoreboard", undefined);
      var cream = '#F5E9CA',
        amber = '#F5C77F',
        muted = '#B5C9C3',
        ink = '#132E35EE';
      var color = function color(hex) {
        return new Color().fromHEX(hex);
      };
      function node(parent, name, x, y) {
        if (x === void 0) {
          x = 0;
        }
        if (y === void 0) {
          y = 0;
        }
        var n = new Node(name);
        n.layer = Layers.Enum.UI_2D;
        n.parent = parent;
        n.setPosition(x, y, 0);
        n.addComponent(UITransform);
        return n;
      }
      function shape(n) {
        var g = n.addComponent(Graphics);
        g.lineWidth = 1;
        return g;
      }
      function rect(g, x, y, w, h, r, c) {
        g.fillColor = color(c);
        g.roundRect(x, y, w, h, r);
        g.fill();
      }
      function line(g, points, c, w) {
        g.strokeColor = color(c);
        g.lineWidth = w;
        g.moveTo(points[0][0], points[0][1]);
        for (var _iterator = _createForOfIteratorHelperLoose(points.slice(1)), _step; !(_step = _iterator()).done;) {
          var p = _step.value;
          g.lineTo(p[0], p[1]);
        }
        g.stroke();
      }
      function text(n, s, x, y, size, c, bold) {
        if (bold === void 0) {
          bold = false;
        }
        var l = node(n, s, x, y).addComponent(Label);
        l.fontFamily = 'Arial, Microsoft YaHei, sans-serif';
        l.fontSize = size;
        l.lineHeight = size * 1.22;
        l.isBold = bold;
        l.color = color(c);
        l.string = s;
        return l;
      }
      function badge(g, x, y) {
        var edge = [[x - 17, y + 15], [x + 17, y + 15], [x + 16, y - 5], [x + 10, y - 13], [x, y - 18], [x - 10, y - 13], [x - 16, y - 5], [x - 17, y + 15]];
        line(g, edge, amber, 1.6);
        for (var _i = 0, _arr = [-1, 1]; _i < _arr.length; _i++) {
          var k = _arr[_i];
          line(g, [[x - 11, y - 5], [x - 3, y + 6], [x + 2, y], [x + 6, y + 5], [x + 12, y - 5]], cream, 1.6);
        }
        line(g, [[x - 6, y - 8], [x + 6, y - 8]], amber, 1.3);
        g.fillColor = color(amber);
        g.circle(x + 7, y + 9, 1.6);
        g.fill();
      }
      function ballGlyph(g, x, y, r) {
        g.lineWidth = 1.35;
        g.strokeColor = color(amber);
        g.circle(x, y, r);
        g.stroke();
        var pts = [];
        for (var i = 0; i < 5; i++) {
          var a = (i / 5 + .25) * Math.PI * 2;
          pts.push([x + r * .45 * Math.cos(a), y + r * .45 * Math.sin(a)]);
        }
        line(g, [].concat(pts, [pts[0]]), amber, 1.2);
        pts.forEach(function (p, i) {
          var a = (i / 5 + .25) * Math.PI * 2;
          line(g, [p, [x + r * .96 * Math.cos(a + .12), y + r * .96 * Math.sin(a + .12)]], amber, 1.1);
        });
      }
      var Scoreboard = exports('Scoreboard', /*#__PURE__*/function () {
        function Scoreboard(parent) {
          this.aim = void 0;
          this.prompt = void 0;
          this.action = void 0;
          this.lastCharge = -2;
          this.mouse = void 0;
          this.status = void 0;
          this.root = void 0;
          this.badge = void 0;
          this.scorePanel = void 0;
          this.hint = void 0;
          this.toast = void 0;
          this.number = void 0;
          this.lastW = 0;
          this.lastH = 0;
          this.kickPower = 0;
          this.kickTime = 0;
          this.result = 0;
          view.setDesignResolutionSize(1280, 720, ResolutionPolicy.FIXED_HEIGHT);
          this.root = node(parent, 'Match overlay');
          var cn = this.root.addComponent(Canvas);
          var camNode = node(this.root, 'Overlay camera');
          var cam = camNode.addComponent(Camera);
          cam.projection = Camera.ProjectionType.ORTHO;
          cam.visibility = Layers.Enum.UI_2D;
          cam.clearFlags = Camera.ClearFlag.DEPTH_ONLY;
          cam.near = .1;
          cam.far = 2000;
          cam.priority = 5;
          cn.cameraComponent = cam;
          this.badge = node(this.root, 'Club patch');
          var a = shape(this.badge);
          rect(a, 0, -30, 213, 60, 10, ink);
          badge(a, 30, 0);
          line(a, [[56, -17], [56, 17]], '#708C89', .8);
          text(this.badge, '松灯镇雪夜球场', 131, 8, 18, cream, true);
          this.status = text(this.badge, '连接中', 132, -13, 11, amber, true);
          this.scorePanel = node(this.root, 'Score');
          var b = shape(this.scorePanel);
          rect(b, -123, -30, 123, 60, 10, ink);
          ballGlyph(b, -103, 10, 7);
          text(this.scorePanel, '进 球', -76, 10, 12, muted, true);
          text(this.scorePanel, 'G O A L S', -87, -10, 9, amber, true);
          line(b, [[-58, -16], [-58, 16]], '#708C89', .8);
          this.number = text(this.scorePanel, '00', -29, 0, 29, cream, true);
          this.hint = node(this.root, 'Controls');
          var c = shape(this.hint);
          rect(c, -295, -18, 590, 36, 12, ink);
          text(this.hint, 'WASD  移动', -240, 0, 13, cream, true);
          this.action = text(this.hint, 'E  控球', -145, 0, 13, amber, true);
          line(c, [[-99, -8], [-99, 8]], '#718A88', 1);
          text(this.hint, '左键蓄力  ·  右键快踢', -14, 0, 13, cream);
          this.mouse = text(this.hint, '', 179, 0, 13, amber);
          this.aim = shape(node(this.root, 'Aim'));
          this.prompt = text(this.root, '', 0, -43, 14, cream, true);
          this.prompt.enableOutline = true;
          this.prompt.outlineColor = color('#132E35');
          this.prompt.outlineWidth = 2;
          this.toast = node(this.root, 'Goal announcement');
          var d = shape(this.toast);
          rect(d, -111, -35, 222, 70, 12, '#173637F5');
          line(d, [[-91, 19], [-55, 19]], amber, 1);
          line(d, [[55, 19], [91, 19]], amber, 1);
          text(this.toast, 'P I N E F A L L', 0, 19, 10, amber, true);
          text(this.toast, '好 球 ！', 4, -7, 27, cream, true);
          this.toast.active = false;
          this.layout();
        }
        var _proto = Scoreboard.prototype;
        _proto.layout = function layout() {
          var size = view.getVisibleSize();
          if (size.width === this.lastW && size.height === this.lastH) return;
          this.lastW = size.width;
          this.lastH = size.height;
          this.badge.setPosition(-size.width * .5 + 24, size.height * .5 - 52, 0);
          this.scorePanel.setPosition(size.width * .5 - 24, size.height * .5 - 52, 0);
          this.hint.setPosition(0, -size.height * .5 + 37, 0);
          this.toast.setPosition(0, size.height * .5 - 101, 0);
        };
        _proto.kickStart = function kickStart(power) {
          this.kickPower = power;
          this.result = 0;
          this.kickTime = performance.now();
        };
        _proto.kickResult = function kickResult(hit) {
          if (!this.kickPower) return;
          this.result = hit ? 1 : -1;
          this.kickTime = performance.now();
        };
        _proto.reticle = function reticle(charge) {
          if (charge >= 0) this.kickPower = 0;
          var tint = amber,
            alpha = 1,
            phase = 0;
          if (this.kickPower) {
            var age = performance.now() - this.kickTime;
            if (age >= (this.result ? 200 : 600)) this.kickPower = 0;else {
              charge = this.kickPower;
              if (this.result) {
                tint = this.result > 0 ? '#52FF98' : '#FF535B';
                alpha = Math.min(1, (200 - age) / 95);
                phase = this.result * (1 + Math.round(alpha * 16));
              }
            }
          }
          var step = charge < 0 ? -1 : Math.round(charge * 100);
          var key = step + phase * 128;
          if (key === this.lastCharge) return;
          this.lastCharge = key;
          var fade = function fade(hex) {
            var c = color(hex);
            c.a = Math.round(c.a * alpha);
            return c;
          };
          var g = this.aim;
          g.clear();
          if (step < 0) {
            g.fillColor = color('#132E3577');
            g.circle(0, 0, 3.3);
            g.fill();
            g.fillColor = color('#FFFFFF');
            g.circle(0, 0, 2.25);
            g.fill();
          } else {
            g.strokeColor = fade('#132E35AA');
            g.lineWidth = 5;
            g.circle(0, 0, 14);
            g.stroke();
            g.strokeColor = fade(phase ? tint + '88' : '#FFFFFF99');
            g.lineWidth = 2;
            g.circle(0, 0, 14);
            g.stroke();
            if (step > 0) {
              g.lineWidth = phase ? 4 : 3;
              g.strokeColor = fade(tint);
              if (step === 100) g.circle(0, 0, 14);else g.arc(0, 0, 14, Math.PI / 2, Math.PI / 2 - step * Math.PI / 50, false);
              g.stroke();
            }
          }
        };
        _proto.update = function update(score, time, status, charge, carry, available, cooldown, lockFallback) {
          this.reticle(charge);
          this.hint.setScale(Math.min(1, view.getVisibleSize().width / 610), 1, 1);
          this.action.string = carry ? 'Q  放球' : cooldown > 0 ? 'E  ' + cooldown.toFixed(1) + 's' : 'E  ' + (available || '控球');
          this.prompt.string = available && cooldown <= 0 && charge < 0 ? 'E  ' + available : '';
          var tip = document.pointerLockElement ? '鼠标转向  ·  Esc 释放  ·  R 找球' : lockFallback ? '未锁定  ·  点击重试  ·  R 找球' : '点击画面锁定鼠标  ·  R 找球';
          if (this.mouse.string !== tip) this.mouse.string = tip;
          if (this.status.string !== status) this.status.string = status;
          this.layout();
          var s = score < 10 ? '0' + score : String(score);
          if (this.number.string !== s) {
            this.number.string = s;
            this.number.fontSize = s.length > 2 ? 21 : 29;
          }
          this.toast.active = time > 0;
          if (time > 0) {
            var a = Math.min(1, (1.55 - time) * 7.5, time * 5);
            this.toast.setScale(.84 + .16 * a, .84 + .16 * a, 1);
          }
        };
        return Scoreboard;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SnowPractice.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Online.ts', './Park.ts', './Practice.ts', './Footballer.ts', './FestiveBall.ts', './MatchEffects.ts', './Scoreboard.ts'], function (exports) {
  var _inheritsLoose, _extends, cclegacy, _decorator, profiler, Camera, Layers, Color, AudioSource, view, resources, AudioClip, EffectAsset, Texture2D, Node, input, Input, game, Game, KeyCode, Vec3, Vec4, settings, Settings, screen, Size, JsonAsset, Material, Component, Online, Park, CONTROL, clamp, pitchDepth, aimAlongRay, inReach, Practice, Footballer, FestiveBall, MatchEffects, Scoreboard;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _extends = module.extends;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      profiler = module.profiler;
      Camera = module.Camera;
      Layers = module.Layers;
      Color = module.Color;
      AudioSource = module.AudioSource;
      view = module.view;
      resources = module.resources;
      AudioClip = module.AudioClip;
      EffectAsset = module.EffectAsset;
      Texture2D = module.Texture2D;
      Node = module.Node;
      input = module.input;
      Input = module.Input;
      game = module.game;
      Game = module.Game;
      KeyCode = module.KeyCode;
      Vec3 = module.Vec3;
      Vec4 = module.Vec4;
      settings = module.settings;
      Settings = module.Settings;
      screen = module.screen;
      Size = module.Size;
      JsonAsset = module.JsonAsset;
      Material = module.Material;
      Component = module.Component;
    }, function (module) {
      Online = module.Online;
    }, function (module) {
      Park = module.Park;
    }, function (module) {
      CONTROL = module.CONTROL;
      clamp = module.clamp;
      pitchDepth = module.pitchDepth;
      aimAlongRay = module.aimAlongRay;
      inReach = module.inReach;
      Practice = module.Practice;
    }, function (module) {
      Footballer = module.Footballer;
    }, function (module) {
      FestiveBall = module.FestiveBall;
    }, function (module) {
      MatchEffects = module.MatchEffects;
    }, function (module) {
      Scoreboard = module.Scoreboard;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "b70aenXB2JCvZiv0XD/1IMR", "SnowPractice", undefined);
      var ccclass = _decorator.ccclass;
      // Orbit a point just above the shoulder. Keep the optical axis parallel to W.
      var VIEW = {
        distance: 2.2,
        shoulder: .52,
        pivot: 1.84,
        pitch: .26,
        fov: 60,
        up: 1.40,
        down: 1.38
      };
      function loadResource(path, type) {
        return new Promise(function (resolve, reject) {
          return resources.load(path, type, function (error, asset) {
            if (error) reject(error);else resolve(asset);
          });
        });
      }
      var SnowPractice = exports('SnowPractice', (_dec = ccclass('SnowPractice'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SnowPractice, _Component);
        function SnowPractice() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.park = void 0;
          _this.eye = new Vec3();
          _this.practice = new Practice(true, function (p, x, z) {
            return _this.park.resolveMatch(p, x, z);
          });
          _this.yaw = -Math.PI / 2;
          _this.pitch = -.06;
          _this.online = void 0;
          _this.team = [];
          _this.playerView = void 0;
          _this.ballView = void 0;
          _this.fx = void 0;
          _this.ui = void 0;
          _this.camera = void 0;
          _this.materials = void 0;
          _this.meshes = [];
          _this.clips = new Map();
          _this.audio = void 0;
          _this.keys = new Set();
          _this.take = false;
          _this.drop = false;
          _this.power = 0;
          _this.carryView = 0;
          _this.chargeStart = -1;
          _this.elapsed = 0;
          _this.lensKick = 0;
          _this.target = new Vec3();
          _this.walker = new Vec4();
          _this.skater = new Vec4();
          _this.football = new Vec4();
          _this.ready = false;
          _this.clear = function () {
            _this.keys.clear();
            _this.cancelActions();
          };
          // Cocos binds the keyboard to the canvas. Also accept input before first focus.
          _this.browserDown = function (e) {
            if (e.code === 'Escape') {
              _this.released = true;
              _this.cancelActions();
              return;
            }
            if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyR', 'KeyE', 'KeyQ'].includes(e.code)) {
              e.preventDefault();
              // A real key press can capture the pointer before the first kick.
              if (!_this.released && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !_this.lockFallback) _this.captureMouse();
              _this.press(e.keyCode);
            }
          };
          _this.browserUp = function (e) {
            _this.keys["delete"](e.keyCode);
          };
          _this.released = false;
          _this.lockPending = false;
          _this.lockFallback = false;
          _this.lockChange = function () {
            _this.lockPending = false;
            _this.lockFallback = false;
            _this.released = !document.pointerLockElement;
            if (_this.released) _this.cancelActions();
          };
          _this.lockFailed = function () {
            if (document.pointerLockElement) return;
            _this.lockPending = false;
            _this.lockFallback = true;
            _this.released = false;
          };
          _this.menu = function (e) {
            if (document.pointerLockElement || e.target instanceof HTMLCanvasElement) e.preventDefault();
          };
          _this.mouseUp = function (e) {
            if (e.button !== 0 || _this.chargeStart < 0) return;
            _this.power = _this.charge();
            _this.chargeStart = -1;
          };
          _this.mouseDown = function (e) {
            if (!_this.ready || !document.pointerLockElement && !(e.target instanceof HTMLCanvasElement)) return;
            if (e.button !== 0 && e.button !== 2) return;
            e.preventDefault();
            if (!document.pointerLockElement) {
              // A click to enter or resume must never kick the ball.
              var fallback = _this.lockFallback && !_this.released;
              _this.captureMouse();
              if (!fallback) return;
            }
            if (e.button === 0) _this.chargeStart = performance.now();else {
              _this.chargeStart = -1;
              _this.power = CONTROL.quick;
            }
          };
          _this.turn = function (e) {
            if (!document.pointerLockElement && (_this.released || !(e.target instanceof HTMLCanvasElement))) return;
            if (!document.pointerLockElement && (Math.abs(e.movementX) > 480 || Math.abs(e.movementY) > 480)) return;
            _this.yaw -= e.movementX * .003;
            _this.pitch = clamp(_this.pitch + e.movementY * .002, -VIEW.up, VIEW.down);
          };
          _this.resize = function () {
            var _document$getElementB;
            if (typeof document === 'undefined' || !((_document$getElementB = document.getElementById('GameDiv')) != null && _document$getElementB.hasAttribute('data-pinefall'))) return;
            if (settings.querySettings(Settings.Category.SCREEN, 'exactFitScreen')) return;
            var dpr = screen.devicePixelRatio;
            screen.windowSize = new Size(window.innerWidth * dpr, window.innerHeight * dpr);
          };
          return _this;
        }
        var _proto = SnowPractice.prototype;
        _proto.start = function start() {
          var _this2 = this;
          profiler.hideStats();
          this.camera = this.node.getComponent(Camera);
          this.camera.visibility = Layers.Enum.DEFAULT;
          this.camera.clearFlags = Camera.ClearFlag.SOLID_COLOR;
          this.camera.clearColor = new Color(33, 54, 77);
          this.camera.near = .16;
          this.camera.far = 510;
          this.camera.fov = VIEW.fov;
          this.audio = this.node.addComponent(AudioSource);
          view.resizeWithBrowserSize(true);
          resources.loadDir('sounds', AudioClip, function (err, clips) {
            if (!err && _this2.isValid) clips.forEach(function (c) {
              return _this2.clips.set(c.name, c);
            });
          });
          Promise.all([loadResource('park-c1', JsonAsset), loadResource('solstice', EffectAsset), loadResource('pitch/snow-depth/texture', Texture2D), loadResource('pitch/frost-grain/texture', Texture2D), loadResource('pitch/wind-relief/texture', Texture2D), loadResource('pitch/packed-snow/texture', Texture2D), loadResource('summit-reflection/texture', Texture2D), loadResource('summit-holly/texture', Texture2D), loadResource('summit-shade/texture', Texture2D), loadResource('summit-foil/texture', Texture2D), loadResource('summit-asphalt/texture', Texture2D), loadResource('summit-roofs/texture', Texture2D)]).then(function (_ref) {
            var layout = _ref[0],
              effect = _ref[1],
              depth = _ref[2],
              grain = _ref[3],
              relief = _ref[4],
              packing = _ref[5],
              environment = _ref[6],
              leaves = _ref[7],
              shade = _ref[8],
              foil = _ref[9],
              road = _ref[10],
              roofs = _ref[11];
            if (!_this2.isValid) return;
            var make = function make(technique) {
              var m = new Material();
              m.initialize({
                effectAsset: effect,
                technique: technique
              });
              return m;
            };
            _this2.materials = {
              solid: make(0),
              field: make(1),
              sky: make(2),
              flakes: make(3),
              glow: make(4),
              print: make(5),
              wash: make(6),
              nearGoal: make(7),
              snowball: make(8),
              turf: make(9),
              bulbBloom: make(10),
              lacquer: make(11),
              holly: make(12),
              sedan: make(13),
              glazing: make(14),
              roofs: make(15),
              paving: make(16)
            };
            _this2.materials.paving.setProperty('aggregate', grain);
            _this2.materials.paving.setProperty('roadGrain', road);
            _this2.materials.paving.setProperty('shadeMap', shade);
            _this2.materials.roofs.setProperty('pigment', roofs);
            _this2.materials.roofs.setProperty('grain', grain);
            _this2.materials.sedan.setProperty('panorama', environment);
            _this2.materials.solid.setProperty('roadGrain', road);
            _this2.materials.lacquer.setProperty('panorama', environment);
            _this2.materials.lacquer.setProperty('foilAtlas', foil);
            _this2.materials.holly.setProperty('foliage', leaves);
            _this2.materials.glazing.setProperty('panorama', environment);
            _this2.materials.solid.setProperty('shadeMap', shade);
            _this2.materials.solid.setProperty('aggregate', grain);
            _this2.materials.field.setProperty('depthMap', depth);
            _this2.materials.field.setProperty('grainMap', grain);
            _this2.materials.field.setProperty('reliefMap', relief);
            _this2.materials.snowball.setProperty('packingMap', packing);
            _this2.materials.turf.setProperty('depthMap', depth);
            // Simulation coordinates stay relative to midfield. The arrival plaza stays fixed.
            var root = new Node('Match centre');
            root.parent = _this2.node.scene;
            root.setPosition(5, 0, 5);
            _this2.park = new Park(_this2.node.scene, _this2.materials, _this2.meshes, layout.json);
            Object.assign(_this2.practice.player, {
              x: -75,
              z: -5,
              angle: _this2.yaw
            });
            _this2.playerView = new Footballer(root, _this2.materials.solid, _this2.meshes);
            _this2.ballView = new FestiveBall(root, _this2.materials, _this2.meshes);
            _this2.fx = new MatchEffects(root, _this2.materials, _this2.meshes);
            _this2.ui = new Scoreboard(root);
            _this2.practice.onAction = function (e, s) {
              return _this2.feedback(e, s);
            };
            var offline = typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(location.hostname) && new URLSearchParams(location.search).get('debug') === 'solo';
            if (!offline) {
              _this2.team = [_this2.playerView].concat([1, 2, 3].map(function (i) {
                return new Footballer(root, _this2.materials.solid, _this2.meshes, !!(i % 2), i);
              }));
              _this2.online = new Online(_this2.practice, _this2.park, function (slot) {
                _this2.playerView = _this2.team[slot];
                _this2.yaw = _this2.practice.player.angle;
                _this2.pitch = -.06;
              });
              _this2.online.onKickResult = function (hit) {
                return _this2.ui.kickResult(hit);
              };
              _this2.online.start();
            }
            _this2.ready = true;
            _this2.update(0);
          })["catch"](function (error) {
            return console.error('Snow pitch could not start', error);
          });
          input.on(Input.EventType.KEY_DOWN, this.keyDown, this);
          input.on(Input.EventType.KEY_UP, this.keyUp, this);
          game.on(Game.EVENT_HIDE, this.clear, this);
          if (typeof window !== 'undefined') {
            window.addEventListener('mousedown', this.mouseDown, true);
            window.addEventListener('mouseup', this.mouseUp, true);
            window.addEventListener('contextmenu', this.menu, true);
            document.addEventListener('pointerlockchange', this.lockChange);
            document.addEventListener('pointerlockerror', this.lockFailed);
            window.addEventListener('keydown', this.browserDown, true);
            window.addEventListener('keyup', this.browserUp, true);
            window.addEventListener('mousemove', this.turn, true);
            window.addEventListener('blur', this.clear);
            window.addEventListener('resize', this.resize);
            this.resize();
          }
        };
        _proto.captureMouse = function captureMouse() {
          if (document.pointerLockElement || this.lockPending) return;
          var canvas = document.getElementById('GameCanvas');
          if (!(canvas != null && canvas.requestPointerLock)) {
            this.lockFailed();
            return;
          }
          this.lockPending = true;
          try {
            var request = canvas.requestPointerLock();
            request == null || request["catch"](this.lockFailed);
          } catch (_unused) {
            this.lockFailed();
          }
        };
        _proto.cancelActions = function cancelActions() {
          this.chargeStart = -1;
          this.power = 0;
          this.take = this.drop = false;
        };
        _proto.charge = function charge() {
          return this.chargeStart < 0 ? -1 : CONTROL.minPower + (1 - CONTROL.minPower) * clamp((performance.now() - this.chargeStart) / CONTROL.chargeMs, 0, 1);
        };
        _proto.keyDown = function keyDown(e) {
          this.press(e.keyCode);
        };
        _proto.press = function press(code) {
          if (!this.ready || this.keys.has(code)) return;
          if (code === KeyCode.KEY_E) this.take = true;
          if (code === KeyCode.KEY_Q) {
            this.cancelActions();
            this.drop = true;
          }
          if (code === KeyCode.KEY_R) {
            var _this$practice = this.practice,
              p = _this$practice.player,
              b = _this$practice.ball;
            this.yaw = Math.atan2(p.x - b.x, p.z - b.z);
            var range = Math.hypot(p.x - b.x, p.z - b.z);
            var pitch = Math.atan2(VIEW.pivot + this.park.height - b.y, range);
            this.pitch = clamp(pitch + .35 * clamp((3 - range) / 2, 0, 1), -VIEW.up, VIEW.down);
          }
          this.keys.add(code);
        };
        _proto.keyUp = function keyUp(e) {
          this.keys["delete"](e.keyCode);
        };
        _proto.feedback = function feedback(e, s) {
          if (e === 'reset' && !this.online) {
            this.park.level = 0;
            this.park.height = 0;
          }
          if (e !== 'step' || this.park.height === 0) this.fx.event(e, this.practice);
          var volume = e === 'step' ? .12 * s : e === 'touch' ? .32 : e === 'bounce' ? .52 * s : e === 'post' ? .60 : .80;
          var clip = this.clips.get(e);
          if (clip) this.audio.playOneShot(clip, volume);
          if (e === 'shot') this.lensKick = .12;
        };
        _proto.aimPoint = function aimPoint() {
          var o = this.node.worldPosition.clone().subtract(new Vec3(5, 0, 5)),
            d = this.node.forward;
          var depth = pitchDepth(o, d, this.practice.rules);
          return aimAlongRay(o, d, this.practice.ball, depth);
        };
        _proto.update = function update(delta) {
          var _this3 = this,
            _this$online$status,
            _this$online;
          if (!this.ready) return;
          var dt = Math.min(delta, .10);
          this.elapsed += dt;
          var x = Number(this.keys.has(KeyCode.KEY_D)) - Number(this.keys.has(KeyCode.KEY_A));
          var z = Number(this.keys.has(KeyCode.KEY_S)) - Number(this.keys.has(KeyCode.KEY_W));
          var c = Math.cos(this.yaw),
            s = Math.sin(this.yaw);
          // Normalize before sending so per-axis clamping cannot skew diagonals.
          var scale = x && z ? Math.SQRT1_2 : 1;
          if (this.power > 0) this.ui.kickStart(this.power);
          var g = this.practice,
            steps = Math.max(1, Math.ceil(dt / g.rules.step));
          this.park.animate(dt);
          if (this.online) {
            this.online.update(dt, (x * c + z * s) * scale, (z * c - x * s) * scale, this.yaw, this.take, this.drop, this.power, this.power > 0 ? this.aimPoint() : undefined);
            this.team.forEach(function (view, i) {
              var peer = _this3.online.peers[i];
              view.root.active = peer.visible;
              if (peer.visible) {
                view.pose(g, _this3.elapsed, peer);
                view.root.setPosition(peer.x, peer.height, peer.z);
              }
            });
          } else for (var i = 0; i < steps; i++) {
            var shoot = i === 0 && this.power > 0;
            var kicker = g.advancePair({
              x: (x * c + z * s) * scale,
              z: (z * c - x * s) * scale,
              yaw: this.yaw,
              take: !i && this.take,
              drop: !i && this.drop,
              shoot: shoot,
              power: this.power,
              aim: shoot ? this.aimPoint() : undefined
            }, null, dt / steps);
            if (shoot) this.ui.kickResult(kicker === 0);
          }
          this.take = this.drop = false;
          this.power = 0;
          var local = this.playerView;
          local.pose(g, this.elapsed);
          local.root.setPosition(g.player.x, this.park.height, g.player.z);
          this.ballView.pose(g, dt);
          this.fx.update(dt, g);
          var p = g.player,
            b = g.ball;
          this.skater.set(p.x, p.x, p.z, p.z);
          this.football.set(b.x, b.y, b.z, 0);
          this.walker.set(p.x + 5, this.park.height, p.z + 5, 1);
          this.materials.solid.setProperty('walker', this.walker);
          this.materials.paving.setProperty('walker', this.walker);
          this.materials.field.setProperty('skater', this.skater);
          this.materials.field.setProperty('football', this.football);
          this.materials.nearGoal.setProperty('skater', this.skater);
          this.lensKick = Math.max(0, this.lensKick - dt);
          this.carryView += ((p.carry ? 1 : 0) - this.carryView) * (1 - Math.exp(-11 * dt));
          var orbit = VIEW.distance + .42 * this.carryView;
          var pitch = this.pitch + .09 * this.carryView * (1 - clamp(Math.abs(this.pitch) / VIEW.down, 0, 1));
          var distance = orbit * Math.cos(pitch);
          // Raise both camera and look-at point together, preserving steep upward angles.
          var pivot = Math.max(VIEW.pivot + this.lensKick * .29, .36 - orbit * Math.sin(pitch));
          var height = pivot + orbit * Math.sin(pitch);
          // Lean over the shoulder when looking down so the avatar doesn't hide the ball.
          var tilt = clamp((this.pitch - VIEW.pitch) / (VIEW.down - VIEW.pitch), 0, 1);
          var lean = tilt * tilt * (3 - 2 * tilt);
          var shoulder = (VIEW.shoulder + .31 * this.carryView) * (1 - .7 * lean);
          var ox = p.x + c * shoulder - s * lean,
            oz = p.z - s * shoulder - c * lean;
          this.eye.set(ox + s * distance + 5, this.park.height + height, oz + c * distance + 5);
          var fraction = this.park.camera(_extends({}, p, {
            x: p.x + 5,
            z: p.z + 5
          }), this.eye, pivot);
          local.root.active = fraction > .47;
          this.node.setPosition(this.eye);
          this.target.set(this.eye.x - s * distance, this.eye.y - height + pivot, this.eye.z - c * distance);
          this.node.lookAt(this.target);
          var canTake = !p.carry && !g.celebration && inReach(p, b);
          this.ui.update(g.score, g.celebration, (_this$online$status = (_this$online = this.online) == null ? void 0 : _this$online.status) != null ? _this$online$status : 'C1  ·  自由漫游', this.charge(), p.carry, canTake ? '控球' : '', p.cooldown, this.lockFallback);
        };
        _proto.onDestroy = function onDestroy() {
          var _this$online2,
            _this4 = this;
          (_this$online2 = this.online) == null || _this$online2.stop();
          input.off(Input.EventType.KEY_DOWN, this.keyDown, this);
          input.off(Input.EventType.KEY_UP, this.keyUp, this);
          game.off(Game.EVENT_HIDE, this.clear, this);
          if (typeof window !== 'undefined') {
            window.removeEventListener('mousedown', this.mouseDown, true);
            window.removeEventListener('mouseup', this.mouseUp, true);
            window.removeEventListener('contextmenu', this.menu, true);
            window.removeEventListener('mousemove', this.turn, true);
            document.removeEventListener('pointerlockchange', this.lockChange);
            document.removeEventListener('pointerlockerror', this.lockFailed);
            window.removeEventListener('keydown', this.browserDown, true);
            window.removeEventListener('keyup', this.browserUp, true);
            window.removeEventListener('blur', this.clear);
            window.removeEventListener('resize', this.resize);
          }
          this.meshes.forEach(function (m) {
            return m.destroy();
          });
          if (this.materials) Object.keys(this.materials).forEach(function (k) {
            return _this4.materials[k].destroy();
          });
        };
        return SnowPractice;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Summit.ts", ['cc', './Meshcraft.ts'], function (exports) {
  var cclegacy, Craft, norm, TAU, random, cross, add, scale;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      Craft = module.Craft;
      norm = module.norm;
      TAU = module.TAU;
      random = module.random;
      cross = module.cross;
      add = module.add;
      scale = module.scale;
    }],
    execute: function () {
      exports({
        arrival: arrival,
        ornament: ornament
      });
      cclegacy._RF.push({}, "2668eBt+fFL4p+dc4Aa6NRG", "Summit", undefined);
      var brass = 0xe1a75c,
        pine = 0x164641,
        ink = 0x193748,
        pearl = 0xffdfa0,
        frost = 0xe4f0ff;

      // A rolled rim and two bevels catch grazing light without subdivisions on flat faces.
      function trim(c, x, y, z, w, h, d, r, col) {
        var loop = function loop(a, t) {
          var ring = [];
          for (var i = 0; i < 4; i++) for (var j = 0; j <= 4; j++) {
            var angle = (i + j / 4) * Math.PI / 2;
            ring.push([x + (i === 0 || i === 3 ? 1 : -1) * (w / 2 - r) + a * Math.cos(angle), y + t, z + (i < 2 ? 1 : -1) * (d / 2 - r) + a * Math.sin(angle)]);
          }
          return ring;
        };
        var e = Math.min(h * .24, r * .36);
        var rings = [loop(r - e, -h / 2), loop(r, -h / 2 + e), loop(r, h / 2 - e), loop(r - e, h / 2)];
        for (var j = 1; j < 4; j++) for (var i = 0; i < 20; i++) {
          var k = (i + 1) % 20;
          c.face([rings[j - 1][i], rings[j][i], rings[j][k], rings[j - 1][k]], col);
        }
        c.face(rings[3], col, [0, 1, 0]);
        c.face(rings[0], col, [0, -1, 0]);
      }
      function ornament(parent, m, owned) {
        var g = new Craft(),
          R = 4.65;
        g.oval(0, 0, 0, R, R, R, 0x830519, 96, 60);
        // Swept diagonal satin band, raised piping and an embossed star border.
        function sphere(a, h, r) {
          var x = Math.cos(a) * Math.cos(h),
            y = Math.sin(h);
          return [r * (x * .91712 - y * .39861), r * (x * .39861 + y * .91712), r * Math.sin(a) * Math.cos(h)];
        }
        function strip(h, width, r, col) {
          for (var i = 0; i < 128; i++) {
            var a = TAU * i / 128,
              b = TAU * (i + 1) / 128;
            var p = [sphere(a, h - width, r), sphere(a, h + width, r), sphere(b, h + width, r), sphere(b, h - width, r)];
            g.face(p, col, undefined, 0, p.map(norm));
          }
        }
        strip(0, .071, R + .028, brass);
        strip(0, .047, R + .041, 0xfae29c);
        for (var _i = 0, _arr = [-1, 1]; _i < _arr.length; _i++) {
          var s = _arr[_i];
          strip(s * .09, .0048, R + .039, brass);
          strip(s * .139, .009, R + .033, brass);
        }
        // Foil and lamp garlands share a sphere-space mask, avoiding floating decals.
        g.lathe(0, 0, 0, [[4.5, .86, .86], [4.61, .94, .94], [4.7, .94, .94], [4.76, .83, .83], [5.12, .78, .78], [5.21, .83, .83], [5.27, .7, .7], [5.3, 0, 0]], brass, 48);
        for (var i = 0; i < 32; i++) {
          var a = i * TAU / 32,
            b = (i + 1) * TAU / 32;
          g.rod([.83 * Math.sin(a), 4.72, .83 * Math.cos(a)], [.78 * Math.sin(a), 5.13, .78 * Math.cos(a)], .039, brass, 5);
          g.rod([.72 * Math.cos(a), 5.91 + .72 * Math.sin(a), 0], [.72 * Math.cos(b), 5.91 + .72 * Math.sin(b), 0], .081, brass, 8);
        }
        g.mount(parent, 'Ruby lacquer and champagne foil', m.lacquer, owned);
      }

      // Glass is a single skin. The floor, roof, mullions and actual furniture remain opaque.
      function pavilion(root, m, owned, c, side) {
        var glass = new Craft(),
          z = 17 * side,
          sea = 0x709ca6,
          cream = 0xeee5cf;
        function pane(a, b, u, v, y, h, alpha) {
          if (alpha === void 0) {
            alpha = .3;
          }
          glass.face([[a, y, u], [b, y, v], [b, y + h, v], [a, y + h, u]], sea, undefined, alpha);
        }
        // The continuous curved shop windows are baked from the C survey.
        if (side > 0) for (var _i2 = 0, _arr2 = [[13, 43], [16, 47], [22, 46], [28, 41], [32, 45], [29, 46]]; _i2 < _arr2.length; _i2++) {
          var _arr2$_i = _arr2[_i2],
            mid = _arr2$_i[0],
            v = _arr2$_i[1];
          var _x = -v - 3;
          trim(c, _x, 4.36, mid, .94, .88, 2.5, .113, ink);
          trim(c, _x, 4.012, mid, .83, .18, 2.35, .082, 0x102536);
          trim(c, _x, 4.83, mid, .972, .09, 2.54, .07, brass);
          trim(c, _x, 5.78, mid, .99, .092, 2.57, .069, ink);
          c.box(_x, 5.717, mid, .69, .03, 2.28, 0xc4f4ff, .97);
          for (var _i3 = 0, _arr3 = [-1, 1]; _i3 < _arr3.length; _i3++) {
            var a = _arr3[_i3];
            pane(_x + a * .452, _x + a * .452, mid - 1.225, mid + 1.225, 4.86, .9, .186);
            pane(_x - .452, _x + .452, mid + a * 1.225, mid + a * 1.225, 4.86, .9, .186);
            for (var _i4 = 0, _arr4 = [-1, 1]; _i4 < _arr4.length; _i4++) {
              var b = _arr4[_i4];
              c.box(_x + a * .452, 5.302, mid + b * 1.225, .036, .91, .036, 0x86a9b5);
            }
          }
          var _loop = function _loop() {
            var u = mid + j * .784;
            c.lathe(_x, 4.877, u, [[0, .208, .208], [.066, .187, .187], [.075, .16, .16]], 0x244653, 18);
            var center = [_x, 5.22, u],
              accent = [0xb34037, 0x153749, 0x117b78][j + 1];
            c.oval(_x, 5.22, u, .31, .31, .31, 0xfff2d5, 28, 16);
            // Twelve pentagons on the sphere, with curved edges to avoid floating decals.
            for (var _i5 = 0, _arr5 = [-1, 1]; _i5 < _arr5.length; _i5++) {
              var d = _arr5[_i5];
              var _loop2 = function _loop2() {
                var a = i * TAU / 5 + j * .49,
                  axis = i < 0 ? [d, 0, 0] : [d / Math.sqrt(5), d * .894427 * Math.cos(a), d * .894427 * Math.sin(a)];
                var right = norm(cross(axis, [0, 1, 0])),
                  up = cross(axis, right);
                var at = function at(t, r) {
                  return add(center, scale(norm(add(axis, add(scale(right, Math.cos(t) * r), scale(up, Math.sin(t) * r)))), .313));
                };
                for (var l = 0; l < 5; l++) {
                  var a0 = TAU * l / 5,
                    a1 = TAU * (l + 1) / 5,
                    am = (a0 + a1) / 2;
                  for (var _i6 = 0, _arr6 = [[a0, .358, am, .29], [am, .29, a1, .358]]; _i6 < _arr6.length; _i6++) {
                    var _arr6$_i = _arr6[_i6],
                      t = _arr6$_i[0],
                      _r = _arr6$_i[1],
                      _b = _arr6$_i[2],
                      q = _arr6$_i[3];
                    c.face([at(t, 0), at(t, _r * .5), at(_b, q * .5)], accent, axis);
                    c.face([at(t, _r * .5), at(t, _r), at(_b, q), at(_b, q * .5)], accent, axis);
                  }
                }
              };
              for (var i = -1; i < 5; i++) {
                _loop2();
              }
            }
          };
          for (var j = -1; j <= 1; j++) {
            _loop();
          }
        }
        glass.mount(root, side < 0 ? 'Café windows' : 'Sports windows and showcases', m.glazing, owned);
        if (side > 0) return;
        var _loop3 = function _loop3() {
          var u = z + _j * 4,
            x = -37.19,
            y = 3.92;
          c.lathe(x, y, u, [[0, .377, .377], [.04, .38, .38], [.073, .32, .32], [.15, .095, .095], [.742, .073, .073], [.79, .31, .31]], ink, 24);
          c.lathe(x, y, u, [[.785, .728, .728], [.81, .775, .775], [.855, .775, .775]], brass, 36);
          c.lathe(x, y, u, [[.85, .776, .776], [.902, .765, .765], [.918, .74, .74], [.918, 0, 0]], cream, 36);
          var _loop4 = function _loop4() {
            var k = _arr7[_i7];
            var v = u + k * 1.205;
            for (var _i8 = 0, _arr8 = [-1, 1]; _i8 < _arr8.length; _i8++) {
              var _a = _arr8[_i8];
              for (var _i9 = 0, _arr9 = [-1, 1]; _i9 < _arr9.length; _i9++) {
                var _b2 = _arr9[_i9];
                c.rod([x + _a * .262, y + .014, v + _b2 * .26], [x + _a * .176, y + .44, v + _b2 * .16], .026, ink, 7, 0, .036);
              }
            }
            trim(c, x, y + .477, v, .728, .119, .653, .157, 0xc36342);
            for (var i = 0; i < 14; i++) {
              var pt = function pt(n, h) {
                var a = (n / 14 - .5) * 2.49;
                return [x + Math.sin(a) * .37, y + h, v + k * (.353 + .096 * (h - .46)) * Math.cos(a)];
              };
              c.face([pt(i, .49), pt(i + 1, .49), pt(i + 1, .954), pt(i, .954)], 0xb74a30, [0, .15, -k]);
              c.rod(pt(i, .954), pt(i + 1, .954), .021, brass, 6);
            }
          };
          for (var _i7 = 0, _arr7 = [-1, 1]; _i7 < _arr7.length; _i7++) {
            _loop4();
          }
          c.lathe(x, y + .918, u, [[0, .085, .085], [.204, .12, .12], [.214, 0, 0]], 0xb64c36, 18);
          c.lathe(x, y + 1.124, u, [[0, .126, .126], [.028, .125, .125], [.043, .105, .105], [.043, 0, 0]], cream, 18);
        };
        for (var _j = -1; _j <= 1; _j++) {
          _loop3();
        }
      }
      function arrival(root, m, owned, glow) {
        var rnd = random(78123),
          decor = new Craft();
        // Local bounds for each row. Each material has one atlas and no per-leaf nodes.
        function row(label, draw) {
          var body = new Craft(),
            crown = new Craft();
          function bed(x, z, dx, dz, len, base, height, r, slope) {
            if (slope === void 0) {
              slope = 0;
            }
            var phase = rnd() * TAU;
            var pt = function pt(u, w, y) {
              return [-3 - z - u * dz - w * dx, 3.92 + y, x + u * dx - w * dz];
            };
            var crest = function crest(u) {
              return base + height + slope * u + .062 * Math.cos(3.7 * u + phase) + .038 * Math.sin(8.2 * u + phase) - .19 * Math.pow(Math.max(0, 1 - Math.min(u, len - u) / .64), 2);
            };
            var radius = function radius(u) {
              return r * (.94 + .062 * Math.sin(6.35 * u + phase) + .038 * Math.sin(13 * u));
            };
            var leafHeight = function leafHeight(u, w) {
              return crest(u) - .24 * Math.pow(Math.abs(w) / radius(u), 2.75);
            };
            var count = Math.ceil(len / .22);
            var last = [];
            for (var i = 0; i <= count; i++) {
              var u = i * len / count,
                h = crest(u),
                rad = radius(u);
              var ring = [pt(u, -rad * .84, base + slope * u - .042), pt(u, -rad, h - .36), pt(u, -rad * .95, h - .19), pt(u, -rad * .67, h - .071), pt(u, -rad * .26, h), pt(u, rad * .23, h + .019), pt(u, rad * .67, h - .061), pt(u, rad * .95, h - .196), pt(u, rad, h - .347), pt(u, rad * .86, base + slope * u - .042)];
              if (i === 0 || i === count) body.face(ring, pine, [dx, 0, dz]);
              if (i) for (var k = 0; k < 9; k++) {
                var t = Math.sin((k + .5) * Math.PI / 9);
                body.face([last[k], ring[k], ring[k + 1], last[k + 1]], pine, undefined, .39 * t);
              }
              last = ring;
            }
            // Puffy drifts sit astride the canopy. A rolled lip projects beyond the
            // shoulders in places, exposing dark pockets between separate lobes.
            for (var start = .04; start < len - .15;) {
              var span = Math.min(len - start, .53 + rnd() * 1.68),
                n = Math.max(4, Math.ceil(span / .102));
              var drift = rnd() * 6.28,
                offset = (rnd() - .5) * .14,
                thick = .075 + rnd() * .095;
              var prev = [],
                prior = [];
              for (var j = 0; j <= n; j++) {
                var _t = j / n,
                  _u = start + _t * span;
                var fade = Math.pow(Math.max(.00001, Math.sin(_t * Math.PI)), .33);
                var center = offset + .064 * Math.cos(_u * 6 + phase);
                var _ring = [],
                  normals = [];
                for (var _k = 0; _k <= 10; _k++) {
                  var angle = (_k / 10 - .5) * 3.84,
                    side = Math.sin(angle);
                  var bulge = .88 + .104 * Math.sin(drift + _u * 6 + side * 2) + .067 * Math.cos(11 * _u + side * 4 + phase);
                  var w = center + side * radius(_u) * bulge * fade;
                  var cap = thick * Math.cos(angle) * fade;
                  var y = leafHeight(_u, w * .889) + cap - .043 * (1 - fade) + .018 * Math.cos(_u * 8 + side * 3);
                  _ring.push(pt(_u, w, y));
                  var along = (_t - .5) * Math.pow(Math.abs(_t - .5) * 2, 3) * 1.75;
                  normals.push(norm([-dx * side - dz * along, Math.cos(angle), -dz * side + dx * along]));
                }
                if (j) for (var _k2 = 0; _k2 < 10; _k2++) {
                  body.face([prev[_k2], _ring[_k2], _ring[_k2 + 1], prev[_k2 + 1]], frost, undefined, 1, [prior[_k2], normals[_k2], normals[_k2 + 1], prior[_k2 + 1]]);
                }
                prev = _ring;
                prior = normals;
              }
              start += span + .045 + rnd() * .26;
            }
            var _loop5 = function _loop5() {
              var side = _arr10[_i10];
              var _loop6 = function _loop6() {
                var u = Math.min(len - .045, (_j2 + rnd() * .94) / 3.4),
                  y = crest(u) - .084 - rnd() * Math.min(.62, height * .62);
                var w = side * (radius(u) - .045);
                var a = pt(u, w, y);
                var start = rnd() * TAU;
                var _loop7 = function _loop7() {
                  var angle = _k3 * 1.55 + start + .55 * rnd(),
                    du = Math.cos(angle),
                    dh = Math.sin(angle),
                    _long = .116 + .088 * rnd();
                  var at = function at(t, b, push) {
                    return pt(u + _long * (du * t - dh * b), w + side * push, y + _long * (dh * t + du * b));
                  };
                  var tip = at(1, 0, .09 + .085 * rnd()),
                    mid = at(.54, 0, .13);
                  for (var _i11 = 0, _arr11 = [-1, 1]; _i11 < _arr11.length; _i11++) {
                    var turn = _arr11[_i11];
                    var lobe = at(.32, turn * .26, .101),
                      edge = at(.64, turn * .226, .113);
                    body.face([a, lobe, edge, tip, mid], turn === 1 ? 0x206045 : 0x124932, undefined, [.57, .78, .78, .62, .565]);
                  }
                };
                for (var _k3 = 0; _k3 < 4; _k3++) {
                  _loop7();
                }
                if (rnd() < .25) {
                  for (var _k4 = 0; _k4 < 3; _k4++) {
                    var b = pt(u + .061 * Math.cos(_k4 * 2.1 + start), w + side * (.128 + .02 * rnd()), y + .056 * Math.sin(_k4 * 2.1 + start));
                    crown.oval.apply(crown, b.concat([.04, .043, .04, _k4 === 2 ? 0xb31024 : 0xe0212d, 6, 3, .22]));
                  }
                }
              };
              for (var _j2 = 0; _j2 < len * 3.4; _j2++) {
                _loop6();
              }
            };
            for (var _i10 = 0, _arr10 = [-1, 1]; _i10 < _arr10.length; _i10++) {
              _loop5();
            }
          }
          draw(bed);
          body.mount(root, label, m.holly, owned);
          crown.mount(root, label + ' berries', m.solid, owned);
        }
        var _loop8 = function _loop8() {
          var s = _arr12[_i12];
          row('Parking hedge ' + s, function (bed) {
            for (var _i13 = 0, _arr13 = [-1, 1]; _i13 < _arr13.length; _i13++) {
              var k = _arr13[_i13];
              bed(s * (20 + k * .65), 59, 0, 1, 20, .72, k > 0 ? 1.94 : 1.52, .51);
            }
          });
          row('Gateway hedge ' + s, function (bed) {
            for (var _i14 = 0, _arr14 = [-1, 1]; _i14 < _arr14.length; _i14++) {
              var k = _arr14[_i14];
              bed(4.04 * s, 59 - k * .62, s, 0, 15.91, k > 0 ? 0 : .89, k > 0 ? 2.26 : 1.08, .49);
            }
          });
        };
        for (var _i12 = 0, _arr12 = [-1, 1]; _i12 < _arr12.length; _i12++) {
          _loop8();
        }
        row('Road hedge', function (bed) {
          for (var _i15 = 0, _arr15 = [-1, 1]; _i15 < _arr15.length; _i15++) {
            var s = _arr15[_i15];
            for (var _i16 = 0, _arr16 = [-1, 1]; _i16 < _arr16.length; _i16++) {
              var k = _arr16[_i16];
              bed(4.04 * s, 79 + k * .64, s, 0, 15.91, .84, k > 0 ? 1.64 : 1.19, .49);
            }
          }
        });
        row('Walkway hedge', function (bed) {
          for (var _i17 = 0, _arr17 = [-1, 1]; _i17 < _arr17.length; _i17++) {
            var s = _arr17[_i17];
            bed(s * 3.86, 52, 0, 1, 7, .77, .64, .49, .9 / 7);
          }
        });
        var _loop9 = function _loop9() {
          var s = _arr18[_i18];
          // Recessed portal floor lights and snow-capped parapets flank the aisles.
          for (var _i19 = 0, _arr19 = [10.16, 14.08, 22.44, 26.37]; _i19 < _arr19.length; _i19++) {
            var pos = _arr19[_i19];
            var _z = s * pos;
            trim(decor, -33.27, 4.032, _z, .37, .224, 3.74, .087, ink);
            decor.box(-33.47, 4.057, _z, .038, .048, 3.31, pearl, 1);
            for (var _i20 = 0, _arr20 = [-1, 1]; _i20 < _arr20.length; _i20++) {
              var k = _arr20[_i20];
              decor.rod([-33.23, 4.12, _z + k * 1.62], [-33.23, 4.89, _z + k * 1.62], .044, ink, 8);
            }
            decor.rod([-33.23, 4.91, _z - 1.9], [-33.23, 4.91, _z + 1.9], .068, brass, 10);
            decor.rod([-33.23, 4.958, _z - 1.9], [-33.23, 4.958, _z + 1.9], .042, frost, 8);
          }
          for (var i = 0; i < 44; i++) {
            var p = function p(k) {
              return [-29.9 + 2.8 * Math.sin(k * Math.PI / 44), 6.71 + .54 * Math.sin(k * 1.2 * Math.PI / 44), s * (8.3 + 20 * k / 44)];
            };
            decor.rod(p(i), p(i + 1), .075, brass, 8);
            if (i % 4 === 2) {
              var _p = p(i),
                _x2 = _p[0],
                y = _p[1],
                _z2 = _p[2];
              decor.rod([_x2, y - .37, _z2], [_x2, y - .54, _z2], .08, pearl, 8, 1);
              glow.sprite([_x2, y - .54, _z2], .72, 0xffc171, .4);
            }
          }
          // Clear centre bay, rolled awning and recessed downlights. Keep the
          // threshold free of door hardware so both rooms read as open from outside.
          var z = s > 0 ? 19 : -17;
          for (var _i21 = 0, _arr21 = [-1, 1]; _i21 < _arr21.length; _i21++) {
            var _k5 = _arr21[_i21];
            for (var _i22 = 0, _arr22 = [1.13, 3.14, 5.41]; _i22 < _arr22.length; _i22++) {
              var _i23 = _arr22[_i22];
              var v = z + _i23 * _k5;
              decor.oval(s > 0 ? -40.6 : -40.37, 7.768, v, .106, .038, .106, pearl, 10, 4, 1);
              glow.sprite([s > 0 ? -40.6 : -40.37, 7.71, v], .63, 0xffc475, .41);
            }
          }
          pavilion(root, m, owned, decor, s);
          // Granite bed edging, filled return corners and a warm reveal along the drop.
          for (var _i24 = 0, _arr23 = [59.96, 78.12]; _i24 < _arr23.length; _i24++) {
            var _v = _arr23[_i24];
            trim(decor, -_v - 3, 4.95, s * 11.92, .54, .26, 15.89, .095, 0x344f59);
            trim(decor, -_v - 3, 5.103, s * 11.92, .61, .077, 15.95, .1, frost);
          }
          trim(decor, -72, 4.957, s * 19.04, 19.29, .274, .48, .091, ink);
          trim(decor, -72, 5.112, s * 19.04, 19.26, .071, .55, .088, frost);
          decor.rod([-55.13, 4.61, s * 3.229], [-61.86, 5.47, s * 3.229], .021, pearl, 6, .93);
          for (var _i25 = 0, _arr24 = [52.4, 58.65]; _i25 < _arr24.length; _i25++) {
            var _v2 = _arr24[_i25];
            var _y = 3.92 + .9 * (_v2 - 52) / 7;
            trim(decor, -_v2 - 3, _y + .12, 3.14 * s, .47, .25, .47, .072, ink);
            for (var _i26 = 0, _arr25 = [.31, 2.29, 2.794]; _i26 < _arr25.length; _i26++) {
              var h = _arr25[_i26];
              trim(decor, -_v2 - 3, _y + h, 3.14 * s, .346, .059, .346, .048, brass);
            }
            for (var _i27 = 0, _arr26 = [-.125, .125]; _i27 < _arr26.length; _i27++) {
              var a = _arr26[_i27];
              for (var _i28 = 0, _arr27 = [-.125, .125]; _i28 < _arr27.length; _i28++) {
                var b = _arr27[_i28];
                decor.rod([-_v2 - 3 + a, _y + 2.32, 3.14 * s + b], [-_v2 - 3 + a, _y + 2.79, 3.14 * s + b], .017, ink, 6);
              }
            }
          }
        };
        for (var _i18 = 0, _arr18 = [-1, 1]; _i18 < _arr18.length; _i18++) {
          _loop9();
        }
        // The accessible aisles remain open at 6.24 and 19 metres.
        decor.mount(root, 'Brushed brass and architectural reveals', m.solid, owned);
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Village.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Meshcraft.ts', './Practice.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, random, Craft, TAU, mix, norm, cross, sub, FIELD;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      random = module.random;
      Craft = module.Craft;
      TAU = module.TAU;
      mix = module.mix;
      norm = module.norm;
      cross = module.cross;
      sub = module.sub;
    }, function (module) {
      FIELD = module.FIELD;
    }],
    execute: function () {
      exports({
        buildVillage: buildVillage,
        goal: goal
      });
      cclegacy._RF.push({}, "88230N40bFJQ7xVkDjhS4J2", "Village", undefined);
      var pineDark = 0x14383c,
        pineBlue = 0x285054,
        snow = 0xc1d6e1,
        wood = 0x764638,
        trim = 0x4b3033,
        iron = 0x294552;
      var bulbs = [0xffce79, 0xe89170, 0x76c9bd, 0xffdf99];
      function star(m, p, r, col) {
        var c = [p[0], p[1], p[2] + r * .21];
        var points = [];
        for (var i = 0; i < 10; i++) {
          var a = Math.PI / 2 + i * Math.PI / 5,
            k = i % 2 ? r * .43 : r;
          points.push([p[0] + Math.cos(a) * k, p[1] + Math.sin(a) * k, p[2]]);
        }
        for (var _i = 0; _i < 10; _i++) m.face([points[_i], points[(_i + 1) % 10], c], col, undefined, .72);
      }
      function pine(m, lights, r, p, height, festive, detail) {
        if (festive === void 0) {
          festive = false;
        }
        if (detail === void 0) {
          detail = true;
        }
        var width = height * (festive ? .31 : .255) * (1 + r() * .17);
        m.place(p, r() * TAU, 1, function () {
          m.rod([0, 0, 0], [0, height * .9, 0], height * .043, 0x55443d, 7, 0, .03);
          var levels = festive ? 8 : detail ? 6 : 4;
          var _loop = function _loop() {
            var f = j / levels,
              base = height * (.09 + .81 * f),
              radius = width * (1 - .86 * f);
            var thick = height * (.27 - .12 * f);
            var n = detail ? 36 : 18,
              wobble = r() * TAU;
            var tip = [.025 * radius, base + thick, 0],
              bottom = [],
              fringe = [],
              ridge = [],
              under = [];
            var snowCol = festive ? j % 3 ? 0x9dbcc7 : 0xadc8cf : j % 3 ? 0xb5cbdc : 0xc2d4df;
            for (var _i2 = 0; _i2 < n; _i2++) {
              var _a = _i2 / n * TAU + wobble,
                wave = Math.cos(_i2 * TAU / (detail ? 6 : 3) + wobble);
              var lobe = (.93 + .068 * wave) * (.975 + r() * .045);
              var drop = (-.12 * wave + .06 * Math.sin(_a * 3. + j)) * .78 * thick;
              var x = radius * lobe * Math.cos(_a),
                z = radius * lobe * Math.sin(_a);
              bottom.push([x, base + drop, z]);
              under.push([x * .87, base + drop - .075 * thick, z * .87]);
              var cover = (festive ? .76 : .91) + .04 * wave;
              fringe.push([x * cover, base + thick * (festive ? .22 : .14) + drop * .73, z * cover]);
              ridge.push([x * .44, base + thick * .6 + drop * .13, z * .44]);
            }
            for (var _i3 = 0; _i3 < n; _i3++) {
              var k = (_i3 + 1) % n;
              m.face([under[_i3], bottom[_i3], bottom[k], under[k]], pineDark, [0, -.5, 0]);
              var nn = norm([bottom[_i3][0] / radius, .65, bottom[_i3][2] / radius]);
              m.face([bottom[_i3], fringe[_i3], fringe[k], bottom[k]], _i3 % 6 < 3 ? pineDark : pineBlue, nn);
              m.face([fringe[_i3], ridge[_i3], ridge[k], fringe[k]], snowCol, nn);
              m.face([ridge[_i3], tip, ridge[k]], snowCol, norm([nn[0], .98, nn[2]]));
            }
            if (detail && j < levels - 1 && (festive || j % 2 === 0)) for (var _i4 = 0; _i4 < 6; _i4++) {
              var _a2 = _i4 / 6 * TAU + wobble,
                _rad = radius * (.72 + .09 * r());
              m.place([Math.cos(_a2) * _rad, base + thick * .18, Math.sin(_a2) * _rad], -_a2, 1, function () {
                m.oval(0, -.02, 0, .24 * radius, .104 * thick, .17 * radius, pineBlue, 8, 4);
                m.oval(.018 * radius, .043 * thick, 0, .235 * radius, .14 * thick, .17 * radius, snowCol, 10, 5);
              });
            }
          };
          for (var j = 0; j < levels; j++) {
            _loop();
          }
          if (festive) {
            var last;
            for (var i = 0; i <= 115; i++) {
              var f = i / 115,
                a = f * Math.PI * 9,
                h = height * (.15 + .78 * f),
                rad = width * (1 - .90 * f) * .99;
              var q = [Math.cos(a) * rad, h - .10 * Math.cos(i * .72), Math.sin(a) * rad];
              if (last) m.rod(last, q, .017, 0xb88648, 4);
              if (i % 2 === 0) {
                var col = bulbs[i / 2 % bulbs.length | 0];
                m.oval.apply(m, q.concat([.074, .095, .074, col, 6, 4, 1]));
                lights.sprite(m.point(q), .34, col, .37);
              }
              if (i % 7 === 1) m.oval(q[0], q[1] - .13, q[2], .14, .16, .14, i % 3 ? 0xac3739 : 0xe3ac53, 9, 5, .16);
              last = q;
            }
            star(m, [0, height * 1.008, 0], .52, 0xffdd89);
            lights.sprite(m.point([0, height * 1.008, 0]), 1.2, 0xffd68e, .44);
          }
        });
      }
      function drape(m, light, a, b, sag, r, count) {
        var prev = a;
        for (var i = 1; i <= count; i++) {
          var f = i / count,
            q = mix(a, b, f);
          q[1] -= 4 * sag * f * (1 - f);
          m.rod(prev, q, .021, 0x303d44, 4);
          prev = q;
          if (i === count) continue;
          var bulb = [q[0], q[1] - .12, q[2]];
          m.rod(q, bulb, .018, 0x3a4546, 4);
          var c = bulbs[r() > .46 ? 0 : Math.floor(r() * 4)];
          m.oval.apply(m, bulb.concat([.055, .084, .055, c, 7, 4, 1]));
          light.sprite(m.point(bulb), .30, c, .39);
        }
      }
      function windowBay(m, x, y, z, w, h, r, shutters) {
        if (shutters === void 0) {
          shutters = true;
        }
        var lit = r() > .11,
          c = lit ? r() > .45 ? 0xffc57d : 0xffdb96 : 0x548293;
        m.box(x, y, z, w + .18, h + .19, .14, trim);
        m.box(x, y, z + .08, w, h, .04, c, lit ? 1 : .2);
        if (lit) {
          m.box(x, y - h * .26, z + .106, w * .95, h * .46, .009, 0xfab271, .87);
          for (var _i5 = 0, _arr = [-1, 1]; _i5 < _arr.length; _i5++) {
            var side = _arr[_i5];
            var xx = x + side * w * .48;
            m.face([[xx, y + h * .48, z + .112], [xx - side * w * .22, y + h * .48, z + .112], [xx - side * w * .065, y - .05 * h, z + .112]], 0xf4d19a, [0, 0, 1], .78);
          }
        }
        m.box(x, y, z + .117, .066, h, .055, 0x825943);
        m.box(x, y + h * .1, z + .12, w, .062, .056, 0x825943);
        if (shutters) for (var _i6 = 0, _arr2 = [-1, 1]; _i6 < _arr2.length; _i6++) {
          var _side = _arr2[_i6];
          m.box(x + _side * (w * .64 + .035), y, z + .015, w * .25, h + .06, .095, 0x396267);
          for (var i = 0; i < 4; i++) m.box(x + _side * (w * .64 + .035), y + h * (i / 4 - .36), z + .071, w * .22, .034, .025, 0x6b8c8d);
        }
        m.box(x, y - h * .5 - .09, z + .065, w + .36, .11, .25, wood);
        m.oval(x, y - h * .5 - .015, z + .10, w * .64, .074, .15, snow, 10, 4);
      }
      function gable(m, w, d, h, roof, wall) {
        var ridge = h + roof;
        for (var _i7 = 0, _arr3 = [-1, 1]; _i7 < _arr3.length; _i7++) {
          var s = _arr3[_i7];
          m.face([[-w / 2, h, s * d / 2], [w / 2, h, s * d / 2], [0, ridge, s * d / 2]], wall, [0, 0, s]);
          var x = s * (w / 2 + .36),
            e = d / 2 + .35;
          var q = [[0, ridge + .08, -e], [0, ridge + .08, e], [x, h - .10, e], [x, h - .10, -e]];
          var n = norm([s * roof, w * .5, 0]);
          m.face(q, 0x70493d, n);
          var t = q.map(function (p) {
            return [p[0], p[1] + .22, p[2]];
          });
          m.face(t, 0xc5d9e4, n);
          m.face([q[2], q[3], t[3], t[2]], 0xaac6d4, [s, 0, 0]);
          for (var _i8 = 0, _arr4 = [-e, e]; _i8 < _arr4.length; _i8++) {
            var z = _arr4[_i8];
            m.rod([0, ridge + .05, z], [x, h - .12, z], .095, trim, 7);
          }
          for (var j = 0; j < 6; j++) m.oval(x, h + .12, -e + (j + .5) * 2 * e / 6, .14, .115, e * .23, snow, 8, 4);
        }
        m.rod([0, ridge + .28, -d * .55], [0, ridge + .28, d * .55], .115, snow, 8);
      }
      function wreath(m, x, y, z, rad) {
        for (var i = 0; i < 13; i++) {
          var a = i * TAU / 13,
            px = x + Math.cos(a) * rad,
            py = y + Math.sin(a) * rad;
          m.oval(px, py, z, .32 * rad, .35 * rad, .24 * rad, i % 3 ? 0x31564e : 0x527366, 7, 4);
          if (i % 4 === 1) m.oval(px, py, z + .16 * rad, .12 * rad, .12 * rad, .11 * rad, 0xc45d49, 7, 4);
        }
        for (var _i9 = 0, _arr5 = [-1, 1]; _i9 < _arr5.length; _i9++) {
          var s = _arr5[_i9];
          m.face([[x, y + rad, z + .07], [x + s * rad * .42, y + rad * 1.23, z + .07], [x + s * rad * .41, y + rad * .8, z + .07]], 0xcf5a46, [0, 0, 1]);
        }
      }
      function chalet(m, light, wash, smoke, r, p, yaw, w, d, h, wall, special) {
        if (special === void 0) {
          special = false;
        }
        m.place(p, yaw, 1, function () {
          var front = d / 2,
            roof = w * (.36 + r() * .14);
          m.box(0, .21, 0, w + .18, .42, d + .16, 0x68757a);
          m.box(0, h / 2 + .15, 0, w, h - .3, d, wall);
          gable(m, w, d, h, roof, wall);
          wash.place(p, yaw, 1, function () {
            wash.wash([.75, .006, -.63], [w * .92, 0, 0], [.55, 0, d * .96], 0x263d54, .68);
            for (var _i10 = 0, _arr6 = [-1, 1]; _i10 < _arr6.length; _i10++) {
              var side = _arr6[_i10];
              wash.wash([side * w * .3, 1.4, front + .04], [w * .29, 0, 0], [0, 1.25, 0], 0xf9b574, .39);
              wash.wash([side * w * .3, .012, front + .43], [1.33, 0, 0], [0, 0, 1.68], 0xffbf7d, .36);
            }
          });
          // Exposed king post and braces tie the projecting gable into the wall plate.
          m.box(0, h + roof * .70, front + .075, .135, roof * .47, .15, wood);
          for (var _i11 = 0, _arr7 = [-1, 1]; _i11 < _arr7.length; _i11++) {
            var s = _arr7[_i11];
            m.rod([s * w * .40, h + .08, front + .10], [s * w * .23, h + roof * .47, front + .10], .069, wood, 5);
            m.rod([s * w * .49, h - .66, front + .10], [s * w * .35, h - .07, front + .10], .063, trim, 5);
          }
          for (var _i12 = 0, _arr8 = [-w * .48, w * .48]; _i12 < _arr8.length; _i12++) {
            var x = _arr8[_i12];
            for (var _i13 = 0, _arr9 = [-d * .49, d * .49]; _i13 < _arr9.length; _i13++) {
              var z = _arr9[_i13];
              m.box(x, h * .52, z, .19, h, .20, trim);
            }
          }
          for (var k = 0; k < Math.floor(h / .4); k++) m.box(0, .48 + k * .36, front + .012, w - .14, .027, .025, 0x715448);
          m.box(0, h - .09, front + .045, w, .18, .13, wood);
          var dw = .76;
          m.box(0, .92, front + .057, dw + .19, 1.84, .13, trim);
          m.box(0, .92, front + .14, dw, 1.68, .07, 0x3e6366);
          m.box(0, 1.21, front + .19, .35, .43, .036, 0xffcd84, .9);
          m.oval(.25, .78, front + .21, .053, .055, .04, 0xf2cc77, 7, 4, .5);
          wreath(m, 0, 1.58, front + .216, .135);
          for (var _i14 = 0, _arr10 = [-1, 1]; _i14 < _arr10.length; _i14++) {
            var _s = _arr10[_i14];
            windowBay(m, w * .30 * _s, 1.39, front + .06, w * .175, .95, r);
          }
          if (h > 3.1) for (var _i15 = 0, _arr11 = [-1, 1]; _i15 < _arr11.length; _i15++) {
            var _s2 = _arr11[_i15];
            windowBay(m, w * .27 * _s2, h - .68, front + .07, .67, .75, r, false);
          }
          windowBay(m, 0, h + roof * .27, front + .035, .64, .65, r, false);
          for (var _i16 = 0, _arr12 = [-1, 1]; _i16 < _arr12.length; _i16++) {
            var _s3 = _arr12[_i16];
            m.place([_s3 * w / 2, 0, 0], _s3 * Math.PI / 2, 1, function () {
              for (var _i17 = 0, _arr13 = [-1, 1]; _i17 < _arr13.length; _i17++) {
                var _k = _arr13[_i17];
                windowBay(m, _k * d * .23, 1.4, .035, d * .17, .89, r, false);
              }
            });
          }
          var chimneyX = -w * .26;
          m.box(chimneyX, h + roof * .74, -d * .22, .54, roof * .91, .65, 0x83554c);
          m.box(chimneyX, h + roof * 1.20, -d * .22, .68, .16, .77, snow);
          m.box(chimneyX, h + roof * 1.20 + .083, -d * .22, .35, .026, .40, 0x445159);
          if (!special && w > 4.55) for (var _i18 = 0, _arr14 = [-1, 1]; _i18 < _arr14.length; _i18++) {
            var _s4 = _arr14[_i18];
            // Cross-gabled dormers break up the long roof slopes.
            m.place([_s4 * w * .285, h + roof * .47, .37], _s4 * Math.PI / 2, 1, function () {
              m.box(0, .08, 0, 1.07, .67, .87, wall);
              gable(m, 1.12, .98, .42, .50, wall);
              windowBay(m, 0, .12, .45, .62, .43, r, false);
            });
          }
          if (special) for (var i = 0; i < 7; i++) smoke.sprite(m.point([chimneyX, h + roof * 1.20 + .1 + i * .041, -d * .22]), .19 + i * .009, 0xb0bacd, .065, 2);
          m.box(0, .12, front + .37, 1.45, .23, .64, 0xa5bbc4);
          if (special || r() > .44) drape(m, light, [-w * .49, h - .18, front + .2], [w * .49, h - .18, front + .2], .30, r, Math.ceil(w / .37));
          if (special) {
            var colors = [0xb94740, 0xe7cfa1];
            for (var _i19 = 0; _i19 < 10; _i19++) {
              var a = -w * .45 + _i19 * w * .09,
                b = a + w * .09;
              m.face([[a, 2.22, front], [b, 2.22, front], [b, 1.96, front + .94], [a, 1.96, front + .94]], colors[_i19 % 2], [0, .8, .4]);
              m.box((a + b) / 2, 1.87, front + .94, b - a, .19, .065, colors[_i19 % 2]);
            }
            for (var _i20 = 0, _arr15 = [-1, 1]; _i20 < _arr15.length; _i20++) {
              var _s5 = _arr15[_i20];
              m.rod([_s5 * w * .44, 0, front + .91], [_s5 * w * .44, 1.98, front + .91], .047, trim);
            }
            var stall = w * .28;
            m.box(stall, .45, front + .73, w * .29, .83, .49, 0x82523c);
            m.box(stall, .89, front + .73, w * .33, .12, .61, 0xb78359);
            for (var _i21 = 0; _i21 < 4; _i21++) {
              var _x = stall + (_i21 - 1.5) * .22;
              m.lathe(_x, .95, front + .74, [[0, .068, .068], [.14, .088, .088], [.18, .084, .084]], _i21 % 2 ? 0xba5547 : 0xe3d4ac, 9);
            }
          }
        });
      }
      function clockTower(m, light, r, p) {
        m.place(p, .10, 1, function () {
          var w = 3.45;
          m.box(0, 3.1, 0, w, 6.2, w, 0xa18d7e);
          for (var _i22 = 0, _arr16 = [-1, 1]; _i22 < _arr16.length; _i22++) {
            var s = _arr16[_i22];
            for (var _i23 = 0, _arr17 = [-1, 1]; _i23 < _arr17.length; _i23++) {
              var z = _arr17[_i23];
              m.box(s * 1.61, 3.05, z * 1.61, .29, 6.1, .29, 0x71635f);
            }
          }
          for (var i = 0; i < 4; i++) m.place([0, 0, 0], i * Math.PI / 2, 1, function () {
            windowBay(m, 0, 3.2, 1.74, .66, 1.67, r, false);
            for (var row = 0; row < 5; row++) for (var _i24 = 0, _arr18 = [-1, 1]; _i24 < _arr18.length; _i24++) {
              var _s6 = _arr18[_i24];
              m.box(_s6 * (1.53 - r() * .09), .48 + row * 1.02, 1.741, .31 + r() * .18, .15, .039, 0x938278);
            }
            m.box(0, .88, 1.77, .99, 1.75, .09, trim);
            m.oval(0, 1.72, 1.77, .50, .44, .067, trim, 15, 8);
            m.box(0, 1.25, 1.826, .45, .49, .028, 0xffc281, .9);
            m.box(0, 1.25, 1.847, .046, .50, .025, wood);
            m.box(0, 4.79, 1.756, 3.25, .15, .18, 0x7e6c63);
            m.box(0, 5.85, 1.76, 3.7, .22, .28, 0x5f4e49);
          });
          m.box(0, 6.20, 0, 3.88, .25, 3.88, snow);
          m.box(0, 7.38, 0, 3.1, 2.28, 3.1, 0x7d5140);
          for (var _i25 = 0; _i25 < 4; _i25++) m.place([0, 0, 0], _i25 * Math.PI / 2, 1, function () {
            var centre = [0, 7.4, 1.59];
            m.rod(centre, [0, 7.4, 1.71], .88, 0x4a5253, 32);
            var face = [];
            for (var j = 0; j < 40; j++) {
              var a = j / 40 * TAU;
              face.push([.76 * Math.sin(a), 7.4 + .76 * Math.cos(a), 1.72]);
            }
            m.face(face, 0xffdb9a, [0, 0, 1], .95);
            for (var _j = 0; _j < 12; _j++) {
              var _a3 = _j / 12 * TAU;
              m.rod([.56 * Math.sin(_a3), 7.4 + .56 * Math.cos(_a3), 1.747], [.67 * Math.sin(_a3), 7.4 + .67 * Math.cos(_a3), 1.747], .026, 0x6c5142, 5);
            }
            m.rod([0, 7.4, 1.77], [-.40, 7.60, 1.77], .043, 0x4d4140);
            m.rod([0, 7.4, 1.78], [.24, 7.85, 1.78], .034, 0x4d4140);
          });
          m.lathe(0, 0, 0, [[8.48, 2.53, 2.53], [8.67, 2.55, 2.55], [9.0, 1.74, 1.74], [9.55, 1.12, 1.12], [10.18, .91, .91]], 0x6e979d, 8);
          m.lathe(0, 0, 0, [[8.69, 2.52, 2.52], [8.79, 2.42, 2.42], [8.91, 2.09, 2.09]], snow, 8);
          for (var _i26 = 0; _i26 < 8; _i26++) {
            var a = _i26 / 8 * TAU;
            m.rod([Math.cos(a) * .73, 10.1, Math.sin(a) * .73], [Math.cos(a) * .73, 11.23, Math.sin(a) * .73], .089, trim);
          }
          m.oval(0, 10.58, 0, .39, .44, .39, 0xffc37a, 12, 7, .98);
          light.sprite(m.point([0, 10.6, 0]), 1.15, 0xffbb71, .24);
          m.lathe(0, 0, 0, [[11.15, 1.20, 1.20], [11.34, 1.2, 1.2], [11.84, .68, .68], [12.7, .28, .28], [13.46, .045, .045]], 0x82a6b0, 8);
          m.rod([0, 13.35, 0], [0, 13.95, 0], .035, 0xebc78b);
          star(m, [0, 13.88, 0], .27, 0xffd48c);
        });
      }
      function lamp(m, glow, p, side) {
        m.place(p, 0, 1, function () {
          var off = -side * .48;
          m.lathe(0, 0, 0, [[0, .26, .26], [.15, .26, .26], [.24, .18, .18], [.81, .14, .14], [.9, .10, .10], [4.28, .071, .071]], iron, 10);
          m.rod([0, 3.86, 0], [off, 4.42, 0], .053, iron);
          m.rod([0, 4.32, 0], [off, 4.42, 0], .065, iron);
          m.rod([off, 4.43, 0], [off, 4.20, 0], .048, iron);
          m.lathe(off, 0, 0, [[3.59, .14, .14], [3.67, .20, .20], [4.04, .28, .28]], 0xffd79a, 4, 1);
          m.lathe(off, 0, 0, [[4.03, .33, .33], [4.13, .32, .32], [4.31, .078, .078]], iron, 4);
          m.lathe(off, 0, 0, [[4.14, .31, .31], [4.20, .26, .26], [4.32, .07, .07]], snow, 4);
          for (var i = 0; i < 4; i++) {
            var a = i * TAU / 4;
            m.rod([off + Math.cos(a) * .17, 3.61, Math.sin(a) * .17], [off + Math.cos(a) * .27, 4.05, Math.sin(a) * .27], .023, iron, 4);
          }
          m.rod([off, 3.55, 0], [off, 3.65, 0], .15, iron);
          glow.sprite(m.point([off, 3.84, 0]), 1.40, 0xffb45f, .30);
        });
      }
      function goal(m, side, rules) {
        if (rules === void 0) {
          rules = FIELD;
        }
        var z = side * rules.halfLength,
          back = side * (rules.halfLength + rules.depth),
          w = rules.goalHalf,
          h = rules.crossbar;
        var net = 0x9db9bb,
          pipe = 0xf1e9d6;
        for (var _i27 = 0, _arr19 = [-1, 1]; _i27 < _arr19.length; _i27++) {
          var f = _arr19[_i27];
          var x = f * w;
          m.rod([x, 0, z], [x, h, z], rules.post, pipe, 12);
          for (var _i28 = 0, _arr20 = [.25, .64, 1.82]; _i28 < _arr20.length; _i28++) {
            var y = _arr20[_i28];
            m.rod([x, y, z], [x, y + .16, z], rules.post + .002, 0xb95048, 12);
          }
          m.rod([x, 0, back], [x, h * .78, back], .043, 0x819d9e);
          m.rod([x, h, z], [x, h * .78, back], .052, pipe);
          m.rod([x, .045, z], [x, .045, back], .053, pipe);
          for (var i = 1; i < 8; i++) {
            var a = i / 8;
            m.rod([x, 0, z + (back - z) * a], [x, h * (1 - .22 * a), z + (back - z) * a], .011, net, 4);
          }
          for (var _i29 = 1; _i29 < 10; _i29++) {
            var _a4 = _i29 / 10;
            m.rod([x, h * _a4, z], [x, h * .78 * _a4, back], .011, net, 4);
          }
        }
        m.rod([-w, h, z], [w, h, z], rules.post, pipe, 14);
        m.rod([-w, h * .78, back], [w, h * .78, back], .045, pipe);
        m.rod([-w, .04, back], [w, .04, back], .045, pipe);
        for (var _i30 = 1; _i30 < 23; _i30++) {
          var _x2 = -w + 2 * w * _i30 / 23;
          m.rod([_x2, 0, back], [_x2, h * .78, back], .011, net, 4);
          m.rod([_x2, h * .78, back], [_x2, h, z], .011, net, 4);
        }
        for (var _i31 = 1; _i31 < 10; _i31++) m.rod([-w, h * .78 * _i31 / 10, back], [w, h * .78 * _i31 / 10, back], .011, net, 4);
        for (var _i32 = 1; _i32 < 8; _i32++) {
          var _f = _i32 / 8;
          m.rod([-w, h * (1 - .22 * _f), z + (back - z) * _f], [w, h * (1 - .22 * _f), z + (back - z) * _f], .011, net, 4);
        }
      }
      function boards(m, light, r) {
        var brown = 0x955e48;
        function section(a, b) {
          var len = Math.hypot(b[0] - a[0], b[2] - a[2]),
            mid = mix(a, b, .5),
            yaw = -Math.atan2(b[2] - a[2], b[0] - a[0]);
          m.place(mid, yaw, 1, function () {
            var n = Math.ceil(len / 1.52),
              w = len / n;
            for (var i = 0; i < n; i++) {
              var x = -len / 2 + (i + .5) * w,
                col = i % 9 === 2 || i % 9 === 3 ? 0xa75446 : i % 9 === 6 || i % 9 === 7 ? 0xc4ab85 : 0x376669;
              m.box(x, .32, 0, w - .023, .59, .13, col);
              m.box(x, .075, 0, w - .023, .11, .16, 0x875e47);
              if (i % 3 === 1) for (var _i33 = 0, _arr21 = [-1, 1]; _i33 < _arr21.length; _i33++) {
                var s = _arr21[_i33];
                m.rod([x - .18, .22, s * .076], [x, .43, s * .076], .020, 0xe3d1a8, 4);
              }
              if (i % 3 === 1) for (var _i34 = 0, _arr22 = [-1, 1]; _i34 < _arr22.length; _i34++) {
                var _s7 = _arr22[_i34];
                m.rod([x, .43, _s7 * .076], [x + .18, .22, _s7 * .076], .020, 0xe3d1a8, 4);
              }
            }
            m.box(0, .62, 0, len + .05, .09, .23, brown);
            m.box(0, .685, 0, len + .06, .06, .235, snow);
            for (var _i35 = 0; _i35 <= n; _i35 += 2) {
              var _x3 = -len / 2 + _i35 * w;
              m.box(_x3, .40, 0, .12, .8, .19, trim);
              m.oval(_x3, .81, 0, .10, .06, .13, snow, 8, 4);
            }
          });
        }
        for (var _i36 = 0, _arr23 = [-1, 1]; _i36 < _arr23.length; _i36++) {
          var s = _arr23[_i36];
          var x = (FIELD.halfWidth + FIELD.boardInset) * s,
            z = (FIELD.halfLength + FIELD.boardInset) * s;
          section([x, 0, -28.65], [x, 0, 28.65]);
          section([-18.65, 0, z], [-2.25, 0, z]);
          section([2.25, 0, z], [18.65, 0, z]);
          for (var _i37 = 0, _arr24 = [-21, -7, 7, 21]; _i37 < _arr24.length; _i37++) {
            var a = _arr24[_i37];
            lamp(m, light, [s * 19.12, 0, a], s);
          }
          for (var i = 0; i < 12; i++) m.oval(s * (19.2 + r() * .8), .08, -26 + i * 4.6, .55 + r() * .6, .3 + r() * .28, 1 + r(), 0xa9c2d0, 12, 5);
        }
      }
      function mountains(m, r) {
        var _loop2 = function _loop2() {
          var peaks = [];
          for (var x = -105; x < 110; x += 9 + r() * 7) peaks.push({
            x: x,
            z: 6 + r() * 5,
            h: (layer ? 8 : 14) + r() * 7,
            w: 12 + r() * 8
          });
          var height = function height(x, z) {
            var h = 0;
            for (var _i38 = 0, _peaks = peaks; _i38 < _peaks.length; _i38++) {
              var p = _peaks[_i38];
              var side = (x - p.x) / p.w,
                front = (z - p.z) / (p.w * .78);
              var angle = Math.atan2(front, side);
              var ribs = 1 + .14 * Math.cos(angle * 5) + .06 * Math.sin(angle * 9 + p.x);
              h = Math.max(h, p.h * (1 - Math.hypot(side, front) * ribs));
            }
            var grit = Math.sin(x * .83 + z * .45) + .45 * Math.sin(x * 1.79 - z * 1.33);
            return h + grit * Math.min(1, h * .15) * .50;
          };
          var z0 = layer ? -74 : -100,
            step = 1.22,
            cols = 162,
            rows = 24;
          var grid = [];
          for (var j = 0; j <= rows; j++) {
            var row = [];
            for (var i = 0; i <= cols; i++) {
              var _x4 = (i - cols / 2) * step + (r() - .5) * .48,
                z = j * step + (r() - .5) * .42;
              row.push([_x4, height(_x4, z), z0 + z]);
            }
            grid.push(row);
          }
          for (var _j2 = 0; _j2 < rows; _j2++) for (var _i39 = 0; _i39 < cols; _i39++) {
            var a = grid[_j2][_i39],
              b = grid[_j2 + 1][_i39],
              c = grid[_j2 + 1][_i39 + 1],
              d = grid[_j2][_i39 + 1];
            for (var _i40 = 0, _arr25 = [[a, b, c], [a, c, d]]; _i40 < _arr25.length; _i40++) {
              var tri = _arr25[_i40];
              var n = norm(cross(sub(tri[1], tri[0]), sub(tri[2], tri[0])));
              var h = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
              var cover = n[1] + .16 * n[0] + .015 * h;
              var ink = h < 3.3 ? layer ? 0x4c6177 : 0x657991 : cover > .91 ? layer ? 0x91a7bf : 0xacb8c9 : cover > .75 ? layer ? 0x758aa4 : 0x94a5bc : layer ? 0x4f627f : 0x7385a0;
              m.face(tri, ink, n, .19);
            }
          }
        };
        for (var layer = 0; layer < 2; layer++) {
          _loop2();
        }
      }
      function clippedTurf(root, material, owned) {
        var turf = new Craft(),
          r = random(FIELD.seed + 39);
        var colors = [0x506641, 0x506452, 0x617048, 0x887958];
        for (var clump = 0; clump < 5600; clump++) {
          var x = (r() * 2 - 1) * (FIELD.halfWidth + .25),
            z = (r() * 2 - 1) * (FIELD.halfLength + .25);
          var lay = .65 + .9 * Math.sin(.54 * z + .14 * x),
            height = .024 + .039 * r();
          for (var j = 0; j < 5; j++) {
            var a = lay + (r() - .5) * 2.8,
              dx = Math.sin(a),
              dz = Math.cos(a);
            var bx = x + (r() - .5) * .052,
              bz = z + (r() - .5) * .052;
            var w = .0015 + r() * .0025,
              h = height * (.55 + .6 * r());
            var blade = [[bx - w * dz, -.01, bz + w * dx], [bx + w * dz, -.01, bz - w * dx], [bx + dx * h * .40 + w * dz * .63, h * .71, bz + dz * h * .40 - w * dx * .63], [bx + dx * h, h, bz + dz * h], [bx + dx * h * .40 - w * dz * .63, h * .71, bz + dz * h * .40 + w * dx * .63]];
            turf.face(blade, colors[r() * colors.length | 0], [0, 1, 0]);
          }
        }
        turf.mount(root, 'Short grass emerging through frost', material, owned);
      }
      function buildVillage(root, mat, owned) {
        var r = random(FIELD.seed),
          m = new Craft(),
          light = new Craft(),
          terrain = new Craft(),
          sky = new Craft(),
          wash = new Craft(),
          smoke = new Craft();
        sky.box(0, 57, -8, 252, 124, 211, 0xffffff);
        sky.mount(root, 'Night sky', mat.sky, owned);
        terrain.face([[-103, -.012, -100], [-103, -.012, 95], [103, -.012, 95], [103, -.012, -100]], 0xffffff, [0, 1, 0]);
        terrain.mount(root, 'Groomed snow and chalk', mat.field, owned);
        clippedTurf(root, mat.turf, owned);
        mountains(m, r);
        m.place([0, 0, 0], Math.PI, 1, function () {
          return mountains(m, r);
        });
        for (var _i41 = 0, _arr26 = [-1, 1]; _i41 < _arr26.length; _i41++) {
          var end = _arr26[_i41];
          for (var i = 0; i < 58; i++) {
            var x = -66 + i * 2.25 + r() * 1.3,
              z = end * (55 + r() * 9);
            pine(m, light, r, [x, -.25, z], 3.7 + r() * 5.2, false, false);
          }
        }
        var cottages = [[-18, -20, .28, 4.8, 4.7, 3.4, 0xa87058, false], [-12.6, -24, .10, 5.2, 4.7, 3.0, 0xb88765, true], [-7.7, -29, -.08, 4.5, 4.5, 3.2, 0xa57660, false], [-2.8, -25.9, .64, 4.35, 4.6, 2.75, 0xb77959, false], [4.0, -29, -.39, 5.4, 5.7, 4.05, 0xa77963, false], [13.8, -22, -.58, 4.7, 6.4, 3.3, 0xaf7862, false], [20, -18, -.44, 4.4, 4.7, 3., 0x9b7563, true], [-15.5, -10, .94, 4.4, 4.1, 2.95, 0xb88767, true], [17.4, -7, -1.0, 4.8, 4.7, 3.4, 0x9a705e, false], [-16, 1, 1.14, 4.4, 4.2, 3.1, 0x987261, false], [16.0, 4, -1.2, 4.6, 4.3, 2.9, 0xb38468, true]];
        for (var _i42 = 0, _arr27 = [1, -1]; _i42 < _arr27.length; _i42++) {
          var _end = _arr27[_i42];
          for (var _iterator = _createForOfIteratorHelperLoose(cottages), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              _x5 = _step$value[0],
              _z = _step$value[1],
              a = _step$value[2],
              w = _step$value[3],
              d = _step$value[4],
              h = _step$value[5],
              c = _step$value[6],
              shop = _step$value[7];
            var side = _z > -18,
              xx = side ? Math.sign(_x5) * (Math.abs(_x5) + 15) : _x5 * 1.45;
            var zz = side ? _z * 2.3 : _z - 22;
            chalet(m, light, wash, smoke, r, [_end * xx, 0, _end * zz], a + (_end < 0 ? Math.PI : 0), w, d, h, c, shop);
          }
          pine(m, light, r, [_end * 6.9, 0, _end * -39.8], 8.8, true);
        }
        clockTower(m, light, r, [-7.9, 0, -43.9]);
        var _loop3 = function _loop3(_i43) {
          var a = _i43 * TAU / 12,
            rad = 1.45 + r() * .68,
            w = .32 + r() * .43,
            h = .27 + r() * .41,
            d = w * (.72 + r() * .32);
          m.place([6.9 + Math.cos(a) * rad, 0, -39.8 + Math.sin(a) * rad], r() * TAU, 1, function () {
            m.box(0, h * .5, 0, w, h, d, [0xa94c45, 0x356a66, 0xc79b58][_i43 % 3]);
            m.box(0, h * .5, 0, w * .14, h + .018, d + .01, 0xe9c47f);
            m.box(0, h * .5, 0, w + .012, h + .021, d * .13, 0xe9c47f);
            m.oval(-.052, h + .045, 0, .071, .047, .04, 0xe9c47f, 7, 4);
            m.oval(.052, h + .045, 0, .071, .047, .04, 0xe9c47f, 7, 4);
          });
        };
        for (var _i43 = 0; _i43 < 12; _i43++) {
          _loop3(_i43);
        }
        for (var _i44 = 0, _arr28 = [-1, 1]; _i44 < _arr28.length; _i44++) {
          var _side2 = _arr28[_i44];
          for (var _i45 = 0; _i45 < 36; _i45++) {
            var _z2 = -46 + _i45 * 2.65;
            pine(m, light, r, [_side2 * (36 + r() * 6), 0, _z2], 4.5 + r() * 5, false, false);
          }
          for (var _i46 = 0, _arr29 = [-35, -29, -15, -5, 5, 15, 29, 35]; _i46 < _arr29.length; _i46++) {
            var _z3 = _arr29[_i46];
            var _x6 = _side2 * (27.9 + r() * 1.6);
            pine(m, light, r, [_x6, 0, _z3], 5.2 + r() * 2);
            wash.wash([_x6 + .5, .008, _z3 - .3], [2.5, 0, -.4], [1.15, 0, 2.5], 0x24364f, .79);
          }
        }
        for (var _i47 = 0, _arr30 = [-1, 1]; _i47 < _arr30.length; _i47++) {
          var s = _arr30[_i47];
          for (var _i48 = 0, _arr31 = [-21, -7, 7, 21]; _i48 < _arr31.length; _i48++) {
            var _z4 = _arr31[_i48];
            wash.wash([s * 18.9, .009, _z4], [2.8, 0, 0], [0, 0, 2.65], 0xffc382, .43);
            wash.wash([s * 19.3, .016, _z4 + .32], [.4, 0, -.19], [.14, 0, .68], 0x293d50, .59);
          }
        }
        boards(m, light, r);
        for (var _i49 = 0, _arr32 = [-1, 1]; _i49 < _arr32.length; _i49++) {
          var _end2 = _arr32[_i49];
          for (var _i50 = 0, _arr33 = [-1, 1]; _i50 < _arr33.length; _i50++) {
            var _s8 = _arr33[_i50];
            var p = [_s8 * 10.4, 4.35, -38.5 * _end2],
              q = [_s8 * 3.8, 3.82, -38 * _end2];
            for (var _i51 = 0, _arr34 = [p, q]; _i51 < _arr34.length; _i51++) {
              var t = _arr34[_i51];
              m.rod([t[0], 0, t[2]], t, .079, wood);
            }
            drape(m, light, p, q, .72, r, 18);
          }
          drape(m, light, [-3.8, 3.82, -38 * _end2], [3.8, 3.82, -38 * _end2], .64, r, 19);
        }
        // Benches sit outside the rebound boards.
        for (var _i52 = 0, _arr35 = [-1, 1]; _i52 < _arr35.length; _i52++) {
          var _side3 = _arr35[_i52];
          for (var _i53 = 0, _arr36 = [-3.1, 2.7]; _i53 < _arr36.length; _i53++) {
            var _z5 = _arr36[_i53];
            m.place([_side3 * 20.55, 0, _z5], _side3 * Math.PI / 2, 1, function () {
              for (var _i54 = 0, _arr37 = [-.75, .75]; _i54 < _arr37.length; _i54++) {
                var _x7 = _arr37[_i54];
                m.box(_x7, .23, 0, .14, .46, .55, iron);
              }
              m.box(0, .48, 0, 2.08, .17, .53, wood);
              m.box(0, .59, 0, 2.1, .07, .55, snow);
              m.box(0, .89, -.23, 2.10, .35, .09, wood);
            });
          }
        }
        var village = m.mount(root, 'Village architecture and pitch', mat.solid, owned);
        var rear = new Craft();
        goal(rear, 1);
        goal(rear, -1);
        var goals = rear.mount(root, 'Both goals', mat.nearGoal, owned);
        light.mount(root, 'Lantern and garland bloom', mat.glow, owned);
        wash.mount(root, 'Light spill and shelter shadows', mat.wash, owned);
        smoke.mount(root, 'Chimney smoke', mat.flakes, owned);
        var flakes = new Craft();
        for (var _i55 = 0; _i55 < 1550; _i55++) flakes.sprite([(r() - .5) * 54, r() * 15, -42 + r() * 84], .012 + r() * .036, 0xe8f5ff, .34 + r() * .43, 1);
        flakes.mount(root, 'Falling snow', mat.flakes, owned);
        return [village, goals];
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Walk.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "f147aiy0FRO+4Xl11XMn4Kk", "Walk", undefined);
      var Walk = exports('Walk', /*#__PURE__*/function () {
        function Walk(data, shared) {
          this.level = 0;
          this.height = 4.82;
          this.grid = void 0;
          this.data = void 0;
          this.data = data;
          this.grid = shared != null ? shared : new Int16Array(Uint8Array.from(atob(data.grid), function (c) {
            return c.charCodeAt(0);
          }).buffer);
        }
        var _proto = Walk.prototype;
        _proto.resolveMatch = function resolveMatch(p, x, z) {
          p.x += 5;
          p.z += 5;
          this.resolve(p, x + 5, z + 5);
          p.x -= 5;
          p.z -= 5;
        };
        _proto.sample = function sample(x, z, l) {
          var i = Math.round((z + 65) * 4),
            j = Math.round((59 - x) * 4);
          return i < 0 || i > 680 || j < 0 || j > 564 ? -32768 : this.grid[(j * 681 + i) * 3 + l];
        };
        _proto.floor = function floor(x, z, l) {
          var h = this.sample(x, z, l);
          if (h === -32768) return -999;
          if (l === 0) {
            var u = Math.abs(z),
              v = -x - 3;
            // One parked car. Rounded corners allow walking past the bumpers.
            if (Math.hypot(Math.max(0, Math.abs(z - 5.47) - .8625), Math.max(0, Math.abs(v - 63.4) - 2.599)) < .51) return -999;
            if (Math.abs(Math.abs(z - 5) - 50.75) < 1.12 && Math.abs(x - 5) < 3.64 && (Math.abs(Math.abs(x - 5) - 3.3) < .36 || Math.abs(Math.abs(z - 5) - 51.5) < .34)) return -999;
            if (v >= 59 && v <= 79 && u > 18.63 && u < 24) return -999;
            if (Math.abs(v - 30.27) < .47 && (u > 7.98 && u < 16.26 || u > 20.26 && u < 28.55)) return -999;
          }
          // Avoid quarter-metre height steps on the short arrival slope.
          if (l === 0 && Math.abs(z) < 3.4 && x <= -55 && x >= -62) return 3.92 + (-55 - x) * .9 / 7;
          if (l === 0 && -x - 3 > 36 && -x - 3 < 51 && this.inStore(z, -x - 3)) return 4;
          return h === -400 ? 0 : h * .01 + 3.92;
        };
        _proto.inStore = function inStore(u, v) {
          var _this$data;
          var ring = (_this$data = this.data) == null ? void 0 : _this$data.walls[u < 0 ? 0 : 1];
          if (!ring) return false;
          var inside = false;
          for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
            var _ring$i = ring[i],
              a = _ring$i[0],
              b = _ring$i[1],
              _ring$j = ring[j],
              x = _ring$j[0],
              z = _ring$j[1];
            if (b > v !== z > v && u < (x - a) * (v - b) / (z - b) + a) inside = !inside;
          }
          return inside;
        };
        _proto.resolve = function resolve(p, x, z) {
          for (var _iterator = _createForOfIteratorHelperLoose(['x', 'z']), _step; !(_step = _iterator()).done;) {
            var axis = _step.value;
            var nx = axis === 'x' ? p.x : x,
              nz = axis === 'z' ? p.z : z;
            var best = -1,
              delta = .59;
            for (var l = 0; l < 3; l++) {
              if (l !== this.level) {
                if (l === 1 && x < -24.2 || this.level === 1 && nx < -24.3) continue;
                if ((l === 2 || this.level === 2) && !(nz < -37 && nx > 9 || nz > 82 && nx < -18 || nz > 7 && nz < 17 && nx < -53)) continue;
              }
              var h = this.floor(nx, nz, l),
                d = Math.abs(h - this.height);
              if (l === 2 && this.level === 0 && h > this.floor(nx, nz, 0) + .015 && d < .41 && h < 4.38) {
                best = 2;
                break;
              }
              if (this.level === 2 && l === 0 && this.floor(nx, nz, 2) > h + .02) continue;
              if (d < delta) {
                best = l;
                delta = d;
              }
            }
            if (best === -1) {
              if (axis === 'x') {
                p.x = x;
                p.vx = 0;
              } else {
                p.z = z;
                p.vz = 0;
              }
            } else {
              this.level = best;
              this.height = this.floor(nx, nz, best);
            }
          }
        };
        return Walk;
      }());
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});