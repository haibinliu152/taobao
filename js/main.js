$(document).ready(function () {
    // // start
    // "use strict";
    // 屏幕设置

    (function () {
        function isMobile() {
            return (/Android|iPhone|iPad|X11|MacOSX|/i.test(navigator.userAgent.replace(" ", "")));
        }
        if (isMobile()) {
            return;
            $("html,body").css({
                width: window.innerWidth
            })
        }
    })();
    /**
     * 
     * dev
     * 
     */
    $.fn.menu = function (option, data) {
        var _this = $(this).eq(0);
        var open = false;
        var btn_trigger = $("<button class='tb-head-button'> " + option.text + " </button>");
        var list = $("<ul class='tb-head-ul'></ul>").eq(0);
        list.css({
            display: "none",
            width: option.innerWidth || "fit-content",
            maxHeight: option.height,
            overflowY: "auto"
        });
        _this.append(btn_trigger);
        var vm = document.createDocumentFragment();
        if (data && data.length > 0) {
            $.each(data, function (every, item) {
                var lis = $("<li data-id=" + every + "> " + item + " </li>");
                lis.on("click", function () {
                    btn_trigger.text(item);
                });
                vm.appendChild(lis[0]);
            });
            list.append(vm);
            function trigger() {
                list.css({
                    display: open ? "block" : "none"
                });
                var _class = "active";
                if (open) {
                    btn_trigger.addClass(_class);
                } else {
                    btn_trigger.removeClass(_class);
                }
            }
            $(document).click(function () {
                open = false;
                trigger();
            });
            btn_trigger.on(option.trigger, function (e) {
                e.stopPropagation();
                open = !open;
                trigger();
            });
            _this.append(list);
        }

    }
    // 页面滚动组件 监听元素显示在屏幕开始执行

    $.fn.scrollView = function (config) {
        var node = $(this);
        if (!config || !config.target) {
            return;
        }
        var target = $(config.target);
        var index = 0;
        var __fn = undefined;
        var win_height = window.innerHeight;
        $(window).on("resize", function () {
            win_height = window.innerHeight;
        });
        function isFun(f) {
            return typeof f === 'function';
        }
        function isVisible(a) {
            return a <= win_height;
        }
        function call() {
            if (isFun(config.accept)) {
                config.accept(index, target);
            }
        }
        function isBottom(a, b) {
            if (a >= b) {
                index += 1;
                if (index === config.count) {
                    node.off("scroll", __fn);
                    if (isFun(config.end)) {
                        config.end(true);
                    }
                }
                call();
            }
        }
        call();
        if (node[0] === window) {
            __fn = function () {
                var top = target.offset().top;
                if (isVisible(top)) {
                    var scroll_height = document.documentElement.scrollTop;
                    var doc_height = $(document).height();
                    isBottom(scroll_height + win_height, doc_height);
                }
            }
            __fn();
            if (isFun(config.init)) {
                config.init(true);
            }
        } else {
        }
        if (config.count > 0) {
            node.on("scroll", __fn);
        }
    }

    var __a = "全球 中国大陆 中国香港 中国台湾 中国澳门 韩国 马来西亚 澳大利亚 新加坡 新西兰 加拿大 日本 越南 泰国 菲律宾 柬埔寨".split(" ");
    var head = {
        world: __a,
    }
    var data = {
        brand: [{
            text: "天猫",
            color: "#FF0036"
        }, {
            text: "聚划算",
            color: "#FF0036"
        }, {
            text: "天猫超市",
            color: "#33c900"
        }, {
            text: "司法拍卖",
            color: null
        }, {
            text: "飞猪旅行",
            color: null
        }, {
            text: "淘宝直播",
            color: null
        }, {
            text: "春季采购节",
            color: null
        }],
        classification: [
            {
                icon: "",
                contents: ["女装", "内衣", "奢侈"]
            },
            {
                icon: "",
                contents: ["女鞋", "男鞋", "箱包"]
            },
            {
                icon: "",
                contents: ["美妆", "饰品", "洗护"]
            }, {
                icon: "",
                contents: ["男装", "运动", "百货"]
            }, {
                icon: "",
                contents: ["手机", "数码", "企业礼品"]
            }, {
                icon: "",
                contents: ["家装", "电器", "车品"]
            }, {
                icon: "",
                contents: ["食品", "生鲜", "母婴"]
            }, {
                icon: "",
                contents: ["医药", "保健", "进口"]
            }, {
                icon: "",
                contents: ["工业品", "商办家具", "定制"]
            }
        ],
        search: {
            hot_word: "背带裤",
            push: "鼠标垫 男装 潮流T恤 时尚女鞋 短裤 半身裙 男士外套 墙纸 行车记录仪 新款男鞋 耳机 时尚女包 沙发".split(" ")
        },
        user: {
            cart: [{
                text: 0,
                name: "购物车"
            }, {
                text: 10,
                name: "待收货"
            }, {
                text: 1,
                name: "待发货"
            }, {
                text: 3,
                name: "待付款"
            }, {
                text: 2,
                name: "待评价"
            }],
            buy_list: [{
                img: "https://gw.alicdn.com/bao/uploaded/i4/645804463/O1CN01WXa3jD1iq6YIOYcxc_!!0-item_pic.jpg_300x300q90.jpg",
                status: "已签收",
                logistics: "物流信息"
            }, {
                img: "https://gw.alicdn.com/bao/uploaded/i4/645804463/O1CN01WXa3jD1iq6YIOYcxc_!!0-item_pic.jpg_300x300q90.jpg",
                status: "派送中",
                logistics: "您的包裹已送货上门，放至家门口。服务由菜鸟驿站【上海市诸光路1355西郊家园店】提供。如有问题可致电13158369520。期待再次为您服务。"
            }],
            roles: [
                {
                    text: "全民制作人",
                    type: "【规则】"
                }
            ]
        }
    }

    $("#menu-world").menu({
        height: "288px",
        innerWidth: "242px",
        trigger: "click",
        text: "全球"
    }, head.world);
    $("#menu-login").menu({
        height: "288px",
        innerWidth: "242px",
        trigger: "click",
        text: "请登录"
    }, null);

    function taobao() {

        function _vm() {
            return document.createDocumentFragment();
        }
        var h = function (rootElement, _data, call) {
            if (data && call && typeof call === 'function') {
                $.each(data, function (a, b) {
                    call(a, b);
                });
            }
        }
        function varructor() {
            /**
             * @author cc
             * @param {*} rootElement 根元素
             * @param {*} data 数据
             * @param {*} call 回调
             */
            render_brand();
            render_types();
            render_search();
            render_cart();
            render_buy();
            render_role();
            load_list();
            var btn = $(".tb-toolkit-button:last-child")
            $(window).on("scroll", function (e) {
                var t = document.documentElement.scrollTop;
                btn.css({
                    display: (t >= 406) ? "block" : "none"
                })
            });
            btn.click(function () {
                $("html,body").animate({
                    scrollTop: 0
                })
            })
        }
        function render_brand() {
            new SimSwiper("#tb-slider", {
                pagination: {
                    el: ".pagehelper",
                    click: true,
                },
                freeMode: true,
                lazy: {
                    prop: "data"
                },
                autoplay: 3500,
                loop: true,
                navigator: {
                    next: "#tb-slide-next",
                    prev: "#tb-slide-prev",
                    key: true,
                }
            });
            var root = $(".tb-pinpai");
            var vm = document.createDocumentFragment();
            var max = data.brand.length;
            $.each(data.brand, function (i, b) {
                var a = $(`<a class="link-pinpai clear" href="javascript:void(0)" style="color:${(b.color || "black")}">${b.text}  </a>`);
                if (i > 0 && i < max) {
                    var c = $(`<a class="pip clear" >|</a>`);
                    vm.appendChild(c[0]);
                }
                if (a[0]) {
                    vm.appendChild(a[0]);
                } else {
                    return;
                }
            });
            root.append(vm);
        }
        function render_types() {
            var root = $(".tb-head-left-list");
            var vm = _vm();
            $.each(data.classification, function (i, b) {
                var li = $('<li class="link-classification" > <i class="i-font tb-font service-arrow">' + b.icon + '</i> </li>');
                $.each(b.contents, function (_c, d) {
                    var a = $('<a class="link-classification-a">' + d + '</a>');
                    if (_c > 0 && _c <= d.length) {
                        var c = $('<a class="pip"> / </a>');
                        li.append(c);
                    }
                    li.append(a);
                });
                vm.appendChild(li[0]);
            });
            root.append(vm);
        }
        function render_search() {
            var root = $(".search-hot");
            var vm = _vm();
            $.each(data.search.push, function (a, b) {
                var link = $('<a title="' + b + '" class="search-link">' + b + '</a>')[0];
                vm.appendChild(link);
            });
            root.append(vm);
        }
        function render_cart() {
            var root = $(".user-cart");
            var vm = _vm();
            $.each(data.user.cart, function (a, b) {
                var el = $('<div class="cart-item"><span class="cart-num">' + b.text + ' </span><span>' + b.name + ' </span></div>');
                vm.appendChild(el[0]);
            });
            root.append(vm);
        }
        function render_buy() {
            var root = $("#user-buy-info> .swiper-wrapper");
            var vm = _vm();
            $.each(data.user.buy_list, function (a, b) {
                var card = $('<div class="swiper-items">' +
                    '<a href="#1" class="buy-info" target="_blank" rel="noopener noreferrer"><img class="img_buy" data="' + b.img + '" alt=""/><div class="buy-more">' +
                    '<span class="buy-status"> ' + b.status + '} </span>' +
                    '<span class="buy-status-logistics">' + b.logistics + ' </span>' +
                    '</div>' +
                    '</a>'
                    + '</div>');
                vm.appendChild(card[0]);
            });
            root.append(vm);
            new SimSwiper("#user-buy-info", {
                loop: false,
                lazy: {
                    prop: "data"
                },
                damping: 98,
                gutter: 0,
                autoplay: 4000,
                direction: "vertical"
            })
        }
        function render_role() {
            var root = $("#tb-role-list > .swiper-wrapper");
            var vm = _vm();
            $.each(data.user.roles, function (i, b) {
                vm.appendChild($('<div class="swiper-items tb-role">' +
                    '<span class="tb-role-type">' + b.type + '</span>' +
                    b.text +
                    '</div>')[0])
            });
            root.append(vm);
            new SimSwiper("#tb-role-list", {
                autoplay: 3000,
                direction: "vertical"
            })
        }
        function load_list() {
            // 加载更多列表
            function h(img, id, img_label, name, price, index) {
                var _id = 0 || id;
                var _price = 0 || price;
                return $('<div class="more-item animated_fade_up" data-id="' + _id + '" style="--delay:' + index + '00ms">' +
                    '<a class="common-link" href="javascript:void(0)">' +
                    '<div class="more-item-image clear">' +
                    '<img src="' + img + '" alt="none">' +
                    '</div>' +
                    '<div class="more-item-detail clear">' +
                    '<span class="more-item-name">' + (img_label ? "<img src=" + img_label + "/>" : img_label) + name + '</span>' +
                    '<span class="more-item-price">' + _price + '</span>' +
                    '</div>' +
                    '</a>' +
                    '/div>');
            }
            $(window).scrollView({
                target: "#more-item-list",
                count: 20,
                accept: function (e, v) {
                    for (var i = 0; i < 6; i++) {
                        v.append(h(
                            'https://img.alicdn.com/bao/uploaded/i1/646406995/O1CN01jMo0G021XlOOZVXpG_!!646406995.jpg',
                            1,
                            'https://img.alicdn.com/bao/uploaded/i1/646406995/O1CN01jMo0G021XlOOZVXpG_!!646406995.jpg',
                            "意大利洋酒 阿佩罗开胃利口酒 APEROL SPRITZ 餐前酒 鸡尾酒调酒",
                            88,
                            i))
                    }
                },
                init: function () {
                    $(".bottom-tips").addClass("loading");
                },
                end: function () {
                    $(".bottom-tips").removeClass("loading").text("到底了~~");
                }
            });
        }
        varructor();
    }
    new taobao();
});