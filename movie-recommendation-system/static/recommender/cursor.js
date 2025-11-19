var cursor = {
    delay: 6,
    _x: 0,
    _y: 0,
    endX: (window.innerWidth / 2),
    endY: (window.innerHeight / 2),
    cursorVisible: true,
    cursorEnlarged: false,
    $dot: document.querySelector('.cursor-dot'),
    $outline: document.querySelector('.cursor-dot-outline'),
    
    init: function() {
        // Set up element sizes
        this.dotSize = this.$dot.offsetWidth;
        this.outlineSize = this.$outline.offsetWidth;
        
        this.setupEventListeners();
        this.animateDotOutline();
    },
    
    setupEventListeners: function() {
        var self = this;
        
        // Anchor hovering with enhanced effect
        document.querySelectorAll('a, button, .submit-button, .card-link').forEach(function(el) {
            el.addEventListener('mouseover', function() {
                self.cursorEnlarged = true;
                self.toggleCursorSize();
                self.$outline.style.borderColor = '#ff9800';
                self.$outline.style.background = 'rgba(255, 152, 0, 0.1)';
            });
            el.addEventListener('mouseout', function() {
                self.cursorEnlarged = false;
                self.toggleCursorSize();
                self.$outline.style.borderColor = 'rgba(255, 152, 0, 0.8)';
                self.$outline.style.background = 'transparent';
            });
        });

        // Input field hovering
        document.querySelectorAll('input, textarea').forEach(function(el) {
            el.addEventListener('mouseover', function() {
                self.$dot.style.background = 'rgba(255, 152, 0, 0.8)';
                self.$outline.style.borderColor = '#ff9800';
                self.$outline.style.transform = 'translate(-50%, -50%) scale(1.2)';
            });
            el.addEventListener('mouseout', function() {
                self.$dot.style.background = 'rgba(255, 152, 0, 0.9)';
                self.$outline.style.borderColor = 'rgba(255, 152, 0, 0.8)';
                if (!self.cursorEnlarged) {
                    self.$outline.style.transform = 'translate(-50%, -50%) scale(1)';
                }
            });
        });
        
        // Click events with ripple effect
        document.addEventListener('mousedown', function() {
            self.cursorEnlarged = true;
            self.toggleCursorSize();
            self.$dot.style.transform = 'translate(-50%, -50%) scale(0.5)';
            self.$outline.style.background = 'rgba(255, 152, 0, 0.2)';
        });
        document.addEventListener('mouseup', function() {
            self.cursorEnlarged = false;
            self.toggleCursorSize();
            self.$dot.style.transform = 'translate(-50%, -50%) scale(1)';
            self.$outline.style.background = 'transparent';
        });
  
        document.addEventListener('mousemove', function(e) {
            // Show the cursor
            self.cursorVisible = true;
            self.toggleCursorVisibility();

            // Position the dot with smooth movement
            self.endX = e.pageX;
            self.endY = e.pageY;
            self.$dot.style.top = self.endY + 'px';
            self.$dot.style.left = self.endX + 'px';
        });
        
        // Hide/show cursor with fade effect
        document.addEventListener('mouseenter', function(e) {
            self.cursorVisible = true;
            self.toggleCursorVisibility();
            self.$dot.style.opacity = 1;
            self.$outline.style.opacity = 1;
        });
        
        document.addEventListener('mouseleave', function(e) {
            self.cursorVisible = false;
            self.toggleCursorVisibility();
            self.$dot.style.opacity = 0;
            self.$outline.style.opacity = 0;
        });

        // Card container hovering for special effect
        document.querySelectorAll('.card-container, .formcontainer').forEach(function(el) {
            el.addEventListener('mouseover', function() {
                self.$outline.style.borderWidth = '3px';
                self.$outline.style.boxShadow = '0 0 20px rgba(255, 152, 0, 0.4)';
            });
            el.addEventListener('mouseout', function() {
                self.$outline.style.borderWidth = '2px';
                self.$outline.style.boxShadow = '0 0 15px rgba(255, 152, 0, 0.3)';
            });
        });
    },
    
    animateDotOutline: function() {
        var self = this;
        
        self._x += (self.endX - self._x) / self.delay;
        self._y += (self.endY - self._y) / self.delay;
        self.$outline.style.top = self._y + 'px';
        self.$outline.style.left = self._x + 'px';
        
        requestAnimationFrame(this.animateDotOutline.bind(self));
    },
    
    toggleCursorSize: function() {
        var self = this;
        
        if (self.cursorEnlarged) {
            self.$dot.style.transform = 'translate(-50%, -50%) scale(0.6)';
            self.$outline.style.transform = 'translate(-50%, -50%) scale(1.8)';
        } else {
            self.$dot.style.transform = 'translate(-50%, -50%) scale(1)';
            self.$outline.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    },
    
    toggleCursorVisibility: function() {
        var self = this;
        
        if (self.cursorVisible) {
            self.$dot.style.opacity = 1;
            self.$outline.style.opacity = 1;
        } else {
            self.$dot.style.opacity = 0;
            self.$outline.style.opacity = 0;
        }
    }
}

cursor.init();