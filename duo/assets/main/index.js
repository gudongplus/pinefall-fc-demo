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
        function Footballer(parent, mat, owned, away) {
          var _this = this;
          if (away === void 0) {
            away = false;
          }
          this.root = void 0;
          this.body = void 0;
          this.head = void 0;
          this.legs = [];
          this.shins = [];
          this.arms = [];
          this.scarfEnd = void 0;
          var coat = away ? 0xc54b3c : 0x237773,
            scarf = away ? 0xf0ad51 : 0xc3493d,
            hat = away ? 0x336284 : 0xd04f42;
          this.root = joint(parent, away ? 'Number 01' : 'Number 07', [0, 0, 0]);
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
            digit(m, -.057, '0');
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

System.register("chunks:///_virtual/main", ['./FestiveBall.ts', './Footballer.ts', './MatchEffects.ts', './Meshcraft.ts', './Online.ts', './Practice.ts', './Scoreboard.ts', './SnowPractice.ts', './Village.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null],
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
              this.burst(FIELD.goalHalf * s, FIELD.crossbar * .7, Math.sign(b.z) * FIELD.halfLength, 20, 2, true);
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
  var _createForOfIteratorHelperLoose, _asyncToGenerator, _regeneratorRuntime, cclegacy, movePlayer;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      movePlayer = module.movePlayer;
    }],
    execute: function () {
      cclegacy._RF.push({}, "37b01yoRdBFYYUdb7CW6EbM", "Online", undefined);
      // The browser SDK is included in the web template. Never simulate a second, local match on disconnect.
      var Online = exports('Online', /*#__PURE__*/function () {
        function Online(game, align) {
          var _this = this;
          this.slot = 0;
          this.together = false;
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
                  client = new sdk.Client(local ? 'ws://127.0.0.1:2567' : 'wss://82.156.66.52');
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
          this.together = false;
          this.game.player.carry = false;
          this.game.other.carry = false;
          this.status = full ? '球场已满 · 自动等位中' : '连接中断 · 正在重连';
          if (this.alive) this.retry = window.setTimeout(function () {
            return _this3.join();
          }, 3000);
        };
        _proto.frame = function frame(f) {
          var g = this.game;
          this.slot = f.slot;
          var me = f.players[this.slot],
            peer = f.players[1 - this.slot];
          var reset = !this.last || this.last.reset !== f.reset;
          if (reset) {
            Object.assign(g.player, me);
            Object.assign(g.ball, f.ball);
            this.align(this.slot);
          }
          g.player.carry = !!me.carry;
          g.player.cooldown = me.cooldown || 0;
          g.other.carry = !!(peer != null && peer.carry);
          if (peer && (reset || !this.together)) Object.assign(g.other, peer);
          this.together = !!peer;
          this.status = (this.slot ? '红衫 01' : '青衫 07') + (peer ? '   ·   2/2 同场' : '   ·   1/2 等待球友');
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
            peer = f.players[1 - this.slot];
          if (movePlayer(p, x, z, dt, g.rules, yaw)) g.onAction('step', Math.hypot(p.vx, p.vz) / g.rules.speed);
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
          if (peer) {
            correct(g.other, peer, mix);
            g.other.vx = peer.vx;
            g.other.vz = peer.vz;
            g.other.stride = peer.stride;
          }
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

System.register("chunks:///_virtual/Practice.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _extends, cclegacy;
  return {
    setters: [function (module) {
      _extends = module.extends;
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
      function pitchDepth(o, d) {
        var exit = function exit(v, dir, limit) {
          return Math.abs(dir) < 1e-7 ? Infinity : (Math.sign(dir) * limit - v) / dir;
        };
        return Math.max(0, Math.min(exit(o.x, d.x, FIELD.halfWidth), exit(o.z, d.z, FIELD.halfLength), d.y > 0 ? (AIM.ceiling - o.y) / d.y : d.y < 0 ? -o.y / d.y : Infinity));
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
        for (var i = 0; i < count; i++) if (groundStep(p, ix, iz, dt / count, t, yaw)) stepped = true;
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
        function Practice(duo) {
          if (duo === void 0) {
            duo = false;
          }
          this.player = spawn(0, false);
          this.other = spawn(1);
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
          this.rules = duo ? FIELD : TUNE;
          this.reset();
        }
        var _proto = Practice.prototype;
        _proto.reset = function reset() {
          var duo = this.rules === FIELD;
          Object.assign(this.player, spawn(0, duo));
          Object.assign(this.other, spawn(1));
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
          var players = [this.player, this.other],
            inputs = [first, second];
          var ball = this.ball;
          var pressing = false;
          for (var i = 0; i < 2; i++) {
            var input = inputs[i],
              p = players[i];
            if (!input) {
              p.carry = false;
              p.buffer = 0;
              continue;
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
            } else if (input.take && !input.shoot && !p.carry && p.cooldown <= 0 && !this.goalSide) {
              p.buffer = players[1 - i].carry ? dt : .15;
              p.cooldown = CONTROL.cooldown;
            }
            if (movePlayer(p, input.x, input.z, dt, this.rules, input.yaw)) this.onAction('step', Math.hypot(p.vx, p.vz) / this.rules.speed, i);
            if ((input.x || input.z) && Math.hypot(ball.x - p.x, ball.z - p.z) < 1.05) pressing = true;
          }
          var a = players[0],
            b = players[1];
          if (first && second) {
            var dx = b.x - a.x,
              dz = b.z - a.z,
              distance = Math.hypot(dx, dz);
            if (distance < .64) {
              var offset = (.64 - distance) * .5;
              var x = distance ? dx / distance * offset : offset,
                z = distance ? dz / distance * offset : 0;
              var w = this.rules.halfWidth + .2,
                h = this.rules.halfLength + .18;
              a.x = clamp(a.x - x, -w, w);
              b.x = clamp(b.x + x, -w, w);
              a.z = clamp(a.z - z, -h, h);
              b.z = clamp(b.z + z, -h, h);
            }
          }
          var dist = function dist(p) {
            return Math.hypot(p.x - ball.x, p.z - ball.z);
          };
          var owner = a.carry ? a : b.carry ? b : null;
          if (owner && (dist(owner) > CONTROL.loose || ball.y > 1)) owner.carry = false;
          if (!this.goalSide) {
            var eligible = function eligible(p) {
              return p.buffer > 0 && !p.carry && inReach(p, ball) && (!(owner != null && owner.carry) || dist(p) < dist(owner));
            };
            var left = first && eligible(a),
              right = second && eligible(b);
            // Explicit E wins. Automatic pickups never steal or intercept a kick.
            if (this.rules === FIELD && !left && !right && !(owner != null && owner.carry) && !(first != null && first.shoot) && !(second != null && second.shoot)) {
              var auto = function auto(p) {
                return !p.autoBlocked && p.shotWait <= 0 && inReach(p, ball, CONTROL.autoScale);
              };
              left = !!first && auto(a);
              right = !!second && auto(b);
            }
            if (left || right) {
              var winner = left ? 0 : 1;
              if (left && right) {
                var diff = dist(a) - dist(b);
                if (Math.abs(diff) < .001) {
                  winner = this.tie;
                  this.tie = 1 - this.tie;
                } else winner = diff < 0 ? 0 : 1;
              }
              a.buffer = b.buffer = 0;
              a.carry = winner === 0;
              b.carry = winner === 1;
              players[winner].deflect = 0;
              players[winner].autoBlocked = false;
              ball.vy = Math.min(0, ball.vy);
              ball.vx *= .35;
              ball.vz *= .35;
              this.onAction('touch', .5, winner);
            }
          }
          // Prioritize an explicit kick, then proximity. Rotate exact ties.
          var lead = first ? 0 : 1;
          if (first && second) {
            var _diff = Math.hypot(a.x - ball.x, a.z - ball.z) - Math.hypot(b.x - ball.x, b.z - ball.z);
            if (first.shoot !== second.shoot) lead = first.shoot ? 0 : 1;else if (Math.abs(_diff) < .001 && first.shoot) {
              lead = this.tie;
              this.tie = 1 - this.tie;
            } else lead = _diff > 0 ? 1 : 0;
          }
          var kicker = -1;
          for (var _i = 0, _arr = [lead, 1 - lead]; _i < _arr.length; _i++) {
            var _i2 = _arr[_i];
            var _input = inputs[_i2];
            if (_input && this.contact(players[_i2], _input, _i2)) {
              kicker = _i2;
              break;
            }
          }
          var carrier = a.carry ? a : b.carry ? b : null;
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
              this.player.carry = this.other.carry = false;
              this.player.buffer = this.other.buffer = 0;
              b.vx = dir.x * _speed + p.vx * AIM.inherit;
              b.vz = dir.z * _speed + p.vz * AIM.inherit;
              b.vy = t === FIELD ? dir.y * _speed : t.loft * power * power;
              p.touchWait = .24;
              this.onAction('shot', power, id);
              return true;
            }
          }
          if (!p.carry && !this.goalSide && d < .67 && b.y < .86) {
            var opponent = id === 0 ? this.other : this.player;
            if (opponent.carry) opponent.deflect = .26;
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
            for (var _i3 = 0, _arr2 = [-t.goalHalf, t.goalHalf]; _i3 < _arr2.length; _i3++) {
              var x = _arr2[_i3];
              this.hitFrame(x, clamp(b.y, 0, t.crossbar), line);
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

System.register("chunks:///_virtual/SnowPractice.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Online.ts', './Practice.ts', './Village.ts', './Footballer.ts', './FestiveBall.ts', './MatchEffects.ts', './Scoreboard.ts'], function (exports) {
  var _inheritsLoose, _createForOfIteratorHelperLoose, cclegacy, _decorator, profiler, Camera, Layers, Color, AudioSource, view, resources, AudioClip, Texture2D, MeshRenderer, input, Input, game, Game, KeyCode, Vec3, geometry, Vec4, settings, Settings, screen, Size, EffectAsset, Material, Component, Online, CONTROL, clamp, AIM, onPitch, pitchDepth, aimAlongRay, inReach, Practice, buildVillage, Footballer, FestiveBall, MatchEffects, Scoreboard;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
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
      Texture2D = module.Texture2D;
      MeshRenderer = module.MeshRenderer;
      input = module.input;
      Input = module.Input;
      game = module.game;
      Game = module.Game;
      KeyCode = module.KeyCode;
      Vec3 = module.Vec3;
      geometry = module.geometry;
      Vec4 = module.Vec4;
      settings = module.settings;
      Settings = module.Settings;
      screen = module.screen;
      Size = module.Size;
      EffectAsset = module.EffectAsset;
      Material = module.Material;
      Component = module.Component;
    }, function (module) {
      Online = module.Online;
    }, function (module) {
      CONTROL = module.CONTROL;
      clamp = module.clamp;
      AIM = module.AIM;
      onPitch = module.onPitch;
      pitchDepth = module.pitchDepth;
      aimAlongRay = module.aimAlongRay;
      inReach = module.inReach;
      Practice = module.Practice;
    }, function (module) {
      buildVillage = module.buildVillage;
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
          _this.practice = new Practice(true);
          _this.away = void 0;
          _this.yaw = 0;
          _this.pitch = VIEW.pitch;
          _this.network = new Online(_this.practice, function (slot) {
            _this.yaw = slot ? Math.PI : 0;
            _this.pitch = VIEW.pitch;
            _this.cancelActions();
            _this.carryView = 0;
          });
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
          _this.scenery = [];
          _this.outsideDepth = 0;
          _this.ray = new geometry.Ray();
          _this.skater = new Vec4();
          _this.football = new Vec4();
          _this.ready = false;
          _this.clear = function () {
            _this.keys.clear();
            _this.cancelActions();
            _this.network.send(0, 0, false);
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
          this.camera.near = .09;
          this.camera.far = 238;
          this.camera.fov = VIEW.fov;
          this.audio = this.node.addComponent(AudioSource);
          view.resizeWithBrowserSize(true);
          resources.loadDir('sounds', AudioClip, function (err, clips) {
            if (!err && _this2.isValid) clips.forEach(function (c) {
              return _this2.clips.set(c.name, c);
            });
          });
          Promise.all([loadResource('solstice', EffectAsset), loadResource('pitch/snow-depth/texture', Texture2D), loadResource('pitch/frost-grain/texture', Texture2D), loadResource('pitch/wind-relief/texture', Texture2D), loadResource('pitch/packed-snow/texture', Texture2D)]).then(function (_ref) {
            var effect = _ref[0],
              depth = _ref[1],
              grain = _ref[2],
              relief = _ref[3],
              packing = _ref[4];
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
              bulbBloom: make(10)
            };
            _this2.materials.field.setProperty('depthMap', depth);
            _this2.materials.field.setProperty('grainMap', grain);
            _this2.materials.field.setProperty('reliefMap', relief);
            _this2.materials.snowball.setProperty('packingMap', packing);
            _this2.materials.turf.setProperty('depthMap', depth);
            var root = _this2.node.scene;
            for (var _iterator = _createForOfIteratorHelperLoose(buildVillage(root, _this2.materials, _this2.meshes)), _step; !(_step = _iterator()).done;) {
              var _this2$scenery;
              var group = _step.value;
              (_this2$scenery = _this2.scenery).push.apply(_this2$scenery, group.getComponentsInChildren(MeshRenderer));
            }
            _this2.playerView = new Footballer(root, _this2.materials.solid, _this2.meshes);
            _this2.away = new Footballer(root, _this2.materials.solid, _this2.meshes, true);
            _this2.ballView = new FestiveBall(root, _this2.materials, _this2.meshes);
            _this2.fx = new MatchEffects(root, _this2.materials, _this2.meshes);
            _this2.ui = new Scoreboard(root);
            _this2.practice.onAction = function (e, s) {
              return _this2.feedback(e, s);
            };
            _this2.network.onKickResult = function (hit) {
              return _this2.ui.kickResult(hit);
            };
            _this2.network.start();
            _this2.ready = true;
            _this2.update(0);
          })["catch"](function (error) {
            return console.error('Snow pitch could not start', error);
          });
          input.on(Input.EventType.KEY_DOWN, this.keyDown, this);
          input.on(Input.EventType.KEY_UP, this.keyUp, this);
          game.on(Game.EVENT_HIDE, this.clear, this);
          if (typeof window !== 'undefined') {
            window.addEventListener('pagehide', this.network.stop);
            window.addEventListener('pageshow', this.network.start);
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
          if (this.keys.has(code)) return;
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
            var pitch = Math.atan2(VIEW.pivot - b.y, range);
            this.pitch = clamp(pitch + .35 * clamp((3 - range) / 2, 0, 1), -VIEW.up, VIEW.down);
          }
          this.keys.add(code);
        };
        _proto.keyUp = function keyUp(e) {
          this.keys["delete"](e.keyCode);
        };
        _proto.feedback = function feedback(e, s) {
          this.fx.event(e, this.practice);
          var volume = e === 'step' ? .12 * s : e === 'touch' ? .32 : e === 'bounce' ? .52 * s : e === 'post' ? .60 : .80;
          var clip = this.clips.get(e);
          if (clip) this.audio.playOneShot(clip, volume);
          if (e === 'shot') this.lensKick = .12;
        }
        // Outside the pitch, only actual solid meshes and the ground can take focus.
        // Filter depth rather than the mouse direction when passing an object's edge.
        ;

        _proto.scanOutside = function scanOutside(dt) {
          var _this3 = this;
          var _this$ray = this.ray,
            o = _this$ray.o,
            d = _this$ray.d;
          Vec3.copy(o, this.node.worldPosition);
          Vec3.copy(d, this.node.forward);
          var depth = d.y < 0 ? -o.y / d.y : Infinity;
          var options = {
            mode: geometry.ERaycastMode.CLOSEST,
            distance: 120,
            doubleSided: true
          };
          var check = function check(renderer) {
            if (!renderer.model || !renderer.node.activeInHierarchy) return;
            var hit = geometry.intersect.rayModel(_this3.ray, renderer.model, options);
            if (hit > 0) depth = Math.min(depth, hit);
          };
          this.scenery.forEach(check);
          if (this.network.together) {
            var peer = this.network.slot ? this.playerView : this.away;
            peer.root.getComponentsInChildren(MeshRenderer).forEach(check);
          }
          if (depth > 120) depth = AIM.fallback;
          this.outsideDepth = this.outsideDepth ? this.outsideDepth + (depth - this.outsideDepth) * (1 - Math.exp(-24 * dt)) : depth;
        };
        _proto.aimPoint = function aimPoint() {
          var o = this.node.worldPosition,
            d = this.node.forward;
          var depth = onPitch(this.practice.player) ? pitchDepth(o, d) : this.outsideDepth || AIM.fallback;
          return aimAlongRay(o, d, this.practice.ball, depth);
        };
        _proto.update = function update(delta) {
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
          this.network.update(dt, (x * c + z * s) * scale, (z * c - x * s) * scale, this.yaw, this.take, this.drop, this.power, this.power > 0 ? this.aimPoint() : undefined);
          this.take = this.drop = false;
          this.power = 0;
          var g = this.practice,
            local = this.network.slot ? this.away : this.playerView;
          var peer = this.network.slot ? this.playerView : this.away;
          local.root.active = true;
          peer.root.active = this.network.together;
          local.pose(g, this.elapsed);
          if (this.network.together) peer.pose(g, this.elapsed, g.other);
          this.ballView.pose(g, dt);
          this.fx.update(dt, g);
          var p = g.player,
            b = g.ball,
            q = this.network.together ? g.other : p;
          this.skater.set(p.x, q.x, p.z, q.z);
          this.football.set(b.x, b.y, b.z, 0);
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
          this.node.setPosition(ox + s * distance, height, oz + c * distance);
          this.target.set(ox, pivot, oz);
          this.node.lookAt(this.target);
          if (onPitch(p)) this.outsideDepth = 0;else this.scanOutside(dt);
          var steal = this.network.together && q.carry;
          var canTake = !p.carry && !g.celebration && inReach(p, b) && (!steal || Math.hypot(p.x - b.x, p.z - b.z) < Math.hypot(q.x - b.x, q.z - b.z));
          this.ui.update(g.score, g.celebration, this.network.status, this.charge(), p.carry, canTake ? steal ? '断球' : '控球' : '', p.cooldown, this.lockFallback);
        };
        _proto.onDestroy = function onDestroy() {
          var _this4 = this;
          input.off(Input.EventType.KEY_DOWN, this.keyDown, this);
          input.off(Input.EventType.KEY_UP, this.keyUp, this);
          game.off(Game.EVENT_HIDE, this.clear, this);
          if (typeof window !== 'undefined') {
            this.network.stop();
            window.removeEventListener('pagehide', this.network.stop);
            window.removeEventListener('pageshow', this.network.start);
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
      exports('buildVillage', buildVillage);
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
      function goal(m, side) {
        var z = side * FIELD.halfLength,
          back = side * (FIELD.halfLength + FIELD.depth),
          w = FIELD.goalHalf,
          h = FIELD.crossbar;
        var net = 0x9db9bb,
          pipe = 0xf1e9d6;
        for (var _i27 = 0, _arr19 = [-1, 1]; _i27 < _arr19.length; _i27++) {
          var f = _arr19[_i27];
          var x = f * w;
          m.rod([x, 0, z], [x, h, z], FIELD.post, pipe, 12);
          for (var _i28 = 0, _arr20 = [.25, .64, 1.82]; _i28 < _arr20.length; _i28++) {
            var y = _arr20[_i28];
            m.rod([x, y, z], [x, y + .16, z], FIELD.post + .002, 0xb95048, 12);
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
        m.rod([-w, h, z], [w, h, z], FIELD.post, pipe, 14);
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