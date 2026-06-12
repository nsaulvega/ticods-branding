</main>
    <?php
    // Detect environment to set base URL for corporate policy pages
    $is_local = (
        isset($_SERVER['HTTP_HOST']) && (
            $_SERVER['HTTP_HOST'] === 'localhost' || 
            $_SERVER['HTTP_HOST'] === '127.0.0.1' || 
            strpos($_SERVER['HTTP_HOST'], '192.168.') === 0
        )
    );
    $ticods_base = $is_local ? '/TicODS/' : 'https://ticods.com/';
    ?>
    <footer class="bg-brand-blue text-white mt-32 py-16">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
                <div class="text-center md:text-left">
                    <div class="flex items-center justify-center md:justify-start gap-4 mb-4">
                        <img src="branding/images/TicODS.png" alt="TicODS Circular Logo" class="h-12 w-auto">
                        <div class="text-2xl font-black tracking-tighter text-white">
                            Tic<span class="text-brand-green">ODS</span>
                        </div>
                    </div>
                    <p class="text-lg font-bold text-brand-green">Tecnologías para los Objetivos de Desarrollo Sostenible</p>
                    <p class="text-slate-400 max-w-sm mt-2 font-sans italic">"Innovación consciente para un futuro circular."</p>
                </div>
                
                <div class="flex flex-col items-center md:items-end gap-3 text-sm text-slate-400">
                    <a href="mailto:hola@ticods.com" class="text-slate-300 hover:text-brand-green transition-colors font-medium">hola@ticods.com</a>
                    <a href="https://ceo.oepm.es/detalleExpediente?numExp=M4327416" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 hover:text-white transition-colors">
                        <svg class="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                        Marca Registrada TicODS &reg;
                    </a>
                </div>
            </div>
            
            <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                <p>&copy; <?php echo date('Y'); ?> TicODS. Todos los derechos reservados.</p>
                <div class="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-2 mt-4 md:mt-0">
                    <a href="<?php echo $ticods_base; ?>index.php" class="hover:text-brand-green">Inicio</a>
                    <a href="<?php echo $ticods_base; ?>filosofia.php" class="hover:text-brand-green">Filosofía</a>
                    <a href="<?php echo $ticods_base; ?>aviso-legal.php" target="_blank" rel="noopener noreferrer" class="hover:text-brand-green">Aviso Legal</a>
                    <a href="<?php echo $ticods_base; ?>politica-privacidad.php" target="_blank" rel="noopener noreferrer" class="hover:text-brand-green">Privacidad</a>
                    <a href="<?php echo $ticods_base; ?>politica-cookies.php" target="_blank" rel="noopener noreferrer" class="hover:text-brand-green">Cookies</a>
                    <a href="<?php echo $ticods_base; ?>admin/index.php" class="hover:text-brand-green">Admin</a>
                </div>
            </div>
        </div>
    </footer>
    <script src="branding/js/accessibility.js" defer></script>
    <script src="branding/js/whatsapp.js" defer></script>
</body>
</html>
