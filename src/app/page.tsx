import React from 'react';
import { Search } from 'lucide-react';

export default function COFEPRISPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#5e233b] text-white">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src="https://ext.same-assets.com/1692098288/1323749308.svg"
              alt="Gobierno de México"
              className="h-12"
            />
          </div>
          <nav className="flex items-center space-x-6">
            <a href="#" className="hover:text-gray-200 transition-colors">Trámites</a>
            <a href="#" className="hover:text-gray-200 transition-colors">Gobierno</a>
            <Search className="h-5 w-5 cursor-pointer hover:text-gray-200" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Entry Number */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Número de ingreso:</h2>
          <p className="text-gray-600">2521065007D00012</p>
        </div>

        {/* Main Title */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Aviso de modificación o baja al aviso de funcionamiento y/o responsable sanitario del establecimiento de insumos para la salud
          </h1>
          <hr className="border-[#ad8961] border-t-2 w-16" />
        </div>

        {/* Proprietor Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Propietario</h2>

          <h3 className="text-lg font-semibold text-gray-700 mb-4">Datos generales</h3>
          <hr className="border-[#ad8961] border-t-2 w-16 mb-6" />

          <h4 className="text-md font-semibold text-gray-700 mb-4">Persona física:</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <span className="font-semibold text-gray-700">Nombre completo:</span>
              <span className="ml-2 text-gray-600">CONSUELO ANTOLINO LOPEZ</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">RFC:</span>
              <span className="ml-2 text-gray-600">AOLC930709A66</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">CURP:</span>
              <span className="ml-2 text-gray-600">AOLC930709MMCNPN06</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Teléfono:</span>
              <span className="ml-2 text-gray-600">7121586498</span>
              <span className="ml-4 font-semibold text-gray-700">Extensión:</span>
            </div>
            <div className="md:col-span-2">
              <span className="font-semibold text-gray-700">Correo electrónico:</span>
              <span className="ml-2 text-gray-600">consueloanlo93@gmail.com</span>
            </div>
          </div>

          <h4 className="text-md font-semibold text-gray-700 mb-4">Domicilio fiscal:</h4>
          <div className="mb-4">
            <p className="text-gray-600 mb-2">16 de Septiembre, No 4904, LOCAL 103, Las Palmas , Puebla,</p>
            <p className="text-gray-600">C.P. 72550, Puebla.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="font-semibold text-gray-700">Vialidades:</span>
              <span className="ml-2 text-gray-600">Entre Calle BURGOS, Calle SEVILLA y CONOCIDO</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Referencia:</span>
              <span className="ml-2 text-gray-600">E COMERCE</span>
            </div>
          </div>
        </div>

        {/* Establishment Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Establecimiento</h2>

          <h3 className="text-lg font-semibold text-gray-700 mb-4">Datos generales</h3>
          <hr className="border-[#ad8961] border-t-2 w-16 mb-6" />

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Nombre del establecimiento(*):</h4>
              <p className="text-gray-600">COMERCIALIZADORA PLASDERI, SA DE CV</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Teléfono(*):</h4>
                <p className="text-gray-600">3333754903</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Extensión:</h4>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Domicilio del establecimiento.</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Código postal(*):</h4>
                <p className="text-gray-600">72550</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Entidad Federativa(*):</h4>
                <p className="text-gray-600">Puebla</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Municipio, demarcación territorial o alcaldía(*):</h4>
                <p className="text-gray-600">Puebla</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Colonia o localidad(*):</h4>
                <p className="text-gray-600">Las Palmas</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Tipo de asentamiento humano(*):</h4>
                <p className="text-gray-600">Colonia</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Tipo y nombre de vialidad(*):</h4>
                <p className="text-gray-600">Av 16 de Septiembre</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Número exterior(*):</h4>
                <p className="text-gray-600">4904</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-1">Número interior:</h4>
                <p className="text-gray-600">Loc 103</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-700 mb-2">¿Entre qué vialidades se encuentra?:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="font-semibold text-gray-700">Tipo de vialidad y nombre(*):</span>
                  <span className="ml-2 text-gray-600">BURGOS</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Tipo de vialidad y nombre(*):</span>
                  <span className="ml-2 text-gray-600">SEVILLA</span>
                </div>
              </div>
              <div className="mt-2">
                <span className="font-semibold text-gray-700">Tipo de vialidad y nombre posterior(*):</span>
                <span className="ml-2 text-gray-600">CONOCIDO</span>
              </div>
            </div>

            <div>
              <span className="font-semibold text-gray-700">Referencia(*):</span>
              <span className="ml-2 text-gray-600">EMPRESA CERTIFICADA PARA VENTAS POR INTERNET</span>
            </div>
          </div>
        </div>

        {/* Industrial Activity Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Actividad industrial</h2>
          <hr className="border-[#ad8961] border-t-2 w-16 mb-6" />

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Sistema de Clasificación Industrial (SCIAN):</h4>
              <p className="text-gray-600 mb-2">
                Farmacias sin minisúper (Farmacias y Boticas sin manejo de medicamentos que contengan estupefacientes y psicotrópicos; vacunas; toxoides; sueros y antitoxinas de origen animal, y hemoderivados) <strong>SCIAN: 464111</strong>
              </p>
              <p className="text-gray-600">
                Comercio al por menor de productos naturistas, medicamentos homeopáticos y de complementos alimenticios (Incluye farmacias homeopáticas sin preparación por dinamización)(excepto alimentos y complementos alimenticios) <strong>SCIAN: 464113</strong>
              </p>
            </div>

            <div>
              <span className="font-semibold text-gray-700">Fecha de inicio de operaciones(*):</span>
              <span className="ml-2 text-gray-600 font-semibold">2025-01-01</span>
            </div>
          </div>
        </div>

        {/* Operating Hours Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Horario de atención</h2>
          <hr className="border-[#ad8961] border-t-2 w-16 mb-6" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="font-semibold text-gray-700">Días de atención(*):</span>
              <span className="ml-2 text-gray-600">Lunes, Martes, Miércoles, Jueves, Sábado, Domingo</span>
            </div>
            <div></div>
            <div>
              <span className="font-semibold text-gray-700">Abierto(*):</span>
              <span className="ml-2 text-gray-600">00:00</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Cerrado(*):</span>
              <span className="ml-2 text-gray-600">23:59</span>
            </div>
          </div>
        </div>

        {/* Legal Representative Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Representante legal y Persona autorizada</h2>
          <hr className="border-[#ad8961] border-t-2 w-16 mb-6" />

          <h3 className="text-lg font-semibold text-gray-700 mb-4">Representante legal</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <span className="font-semibold text-gray-700">Nombre completo:</span>
              <span className="ml-2 text-gray-600">Consuelo Antolino Lopez</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">RFC:</span>
              <span className="ml-2 text-gray-600">AOLC930709A66</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">CURP:</span>
              <span className="ml-2 text-gray-600">AOLC930709MMCNPN06</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Teléfono:</span>
              <span className="ml-2 text-gray-600">5542473296</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Extensión:</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Correo electrónico:</span>
              <span className="ml-2 text-gray-600">maribeletnevit@gmail.com</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <span className="font-semibold text-gray-700">Nombre completo:</span>
              <span className="ml-2 text-gray-600">ADAN OSWALDO CONTRERAS MONTANTE</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">RFC:</span>
              <span className="ml-2 text-gray-600">COMA9610300X0</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">CURP:</span>
              <span className="ml-2 text-gray-600">COMA961030HSPNND00</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Teléfono:</span>
              <span className="ml-2 text-gray-600">3333754903</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Extensión:</span>
            </div>
            <div>
              <span className="font-semibold text-gray-700">Correo electrónico:</span>
              <span className="ml-2 text-gray-600">saluvallesa75@gmail.com</span>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-700 mb-4">Persona autorizada</h3>
        </div>

        {/* Products and Services Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Productos y servicios</h2>
          <hr className="border-[#ad8961] border-t-2 w-16 mb-6" />

          <div className="space-y-6">
            {/* First SCIAN */}
            <div>
              <div className="mb-4">
                <span className="font-semibold text-gray-700">Clave SCIAN:</span>
                <span className="ml-2 text-gray-600">464111</span>
              </div>

              <div className="mb-4">
                <span className="font-semibold text-gray-700">Descripción:</span>
                <p className="text-gray-600 mt-1">
                  Farmacias sin minisúper (Farmacias y Boticas sin manejo de medicamentos que contengan estupefacientes y psicotrópicos; vacunas; toxoides; sueros y antitoxinas de origen animal, y hemoderivados)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="font-semibold text-gray-700">Categoría:</span>
                  <span className="ml-2 text-gray-600">Insumos para la salud</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Grupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos</span>
                </div>
              </div>

              <div className="mb-4">
                <span className="font-semibold text-gray-700">Proceso:</span>
                <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                  <li>Expendio o suministro al público</li>
                  <li>Almacenamiento a temperatura ambiente</li>
                  <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos homeopáticos</span>
                  <div className="ml-6 mt-2">
                    <span className="font-semibold text-gray-700">Proceso:</span>
                    <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                      <li>Expendio o suministro al público</li>
                      <li>Almacenamiento a temperatura ambiente</li>
                      <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos herbolarios</span>
                  <div className="ml-6 mt-2">
                    <span className="font-semibold text-gray-700">Proceso:</span>
                    <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                      <li>Expendio o suministro al público</li>
                      <li>Almacenamiento a temperatura ambiente</li>
                      <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos vitamínicos</span>
                  <div className="ml-6 mt-2">
                    <span className="font-semibold text-gray-700">Proceso:</span>
                    <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                      <li>Expendio o suministro al público</li>
                      <li>Almacenamiento a temperatura ambiente</li>
                      <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos Alopáticos Fracción IV</span>
                  <div className="ml-6 mt-2">
                    <span className="font-semibold text-gray-700">Proceso:</span>
                    <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                      <li>Expendio o suministro al público</li>
                      <li>Almacenamiento a temperatura ambiente</li>
                      <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos Alopáticos Fracción V</span>
                  <div className="ml-6 mt-2">
                    <span className="font-semibold text-gray-700">Proceso:</span>
                    <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                      <li>Expendio o suministro al público</li>
                      <li>Almacenamiento a temperatura ambiente</li>
                      <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos Alopáticos Fracción VI</span>
                  <div className="ml-6 mt-2">
                    <span className="font-semibold text-gray-700">Proceso:</span>
                    <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                      <li>Expendio o suministro al público</li>
                      <li>Almacenamiento a temperatura ambiente</li>
                      <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <span className="font-semibold text-gray-700">Subgrupo:</span>
                <span className="ml-2 text-gray-600">Medicamentos biotecnológicos (excepto vacunas)</span>
              </div>
            </div>

            {/* Second SCIAN */}
            <div className="border-t pt-6">
              <div className="mb-4">
                <span className="font-semibold text-gray-700">Clave SCIAN:</span>
                <span className="ml-2 text-gray-600">464113</span>
              </div>

              <div className="mb-4">
                <span className="font-semibold text-gray-700">Descripción:</span>
                <p className="text-gray-600 mt-1">
                  Comercio al por menor de productos naturistas, medicamentos homeopáticos y de complementos alimenticios (Incluye farmacias homeopáticas sin preparación por dinamización)(excepto alimentos y complementos alimenticios)
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="font-semibold text-gray-700">Categoría:</span>
                  <span className="ml-2 text-gray-600">Insumos para la salud</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Grupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="font-semibold text-gray-700">Proceso:</span>
                  <ul className="list-disc list-inside ml-4 text-gray-600 mt-1">
                    <li>Expendio o suministro al público</li>
                    <li>Almacenamiento a temperatura ambiente</li>
                    <li>Almacenamiento a temperatura de refrigeración y/o congelación</li>
                  </ul>
                </div>

                <div>
                  <span className="font-semibold text-gray-700">Subgrupo:</span>
                  <span className="ml-2 text-gray-600">Medicamentos homeopáticos</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Digital Signatures Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Firma del Representante Legal:</h2>

          <div className="bg-gray-50 p-4 rounded border font-mono text-xs text-gray-600 break-all mb-6">
            HyvfQVYYgzEemua/SKv7mzzAPtCe2Wxjf9hPqL+fMqApe6PGfL6pGuHX7tvi4gqCG3yNZZk/ElUyklHfkA8Cp3A+46KTcYVMO+Xeg+va4foDHyHdFdqPtDGHWjipWuDUDZQg+/ehQpnP4cudJ8cTD1wR7DnU8QtqGQF6zhBwNuYCDnkyiE/mfhjlONqQ/YFNsGAYrKgTzo9yKF9hW9K5NdSPVUefD/iwmVmxaP6UK5EbfrnkHObiWmyKu563zGKvgPLFqS1c/r58yyflPfB5r09vtfmKBnE78xVbTOjhEySkwAw7GeG3IDDt2sLV5UtWsBdiDgwXdqECih94wVZ9Ng==
          </div>

          <h2 className="text-xl font-bold text-gray-800 mb-4">Cadena Original:</h2>

          <div className="bg-gray-50 p-4 rounded border font-mono text-xs text-gray-600 break-all mb-6">
            ||AOLC930709A66|AOLC930709A66|COMERCIALIZADORA PLASDERI, SA DE CV|464111|Farmacias sin minisúper (Farmacias y Boticas sin manejo de medicamentos que contengan estupefacientes y psicotrópicos; vacunas; toxoides; sueros y antitoxinas de origen animal, y hemoderivados)|464113|Comercio al por menor de productos naturistas, medicamentos homeopáticos y de complementos alimenticios (Incluye farmacias homeopáticas sin preparación por dinamización)(excepto alimentos y complementos alimenticios)|L,M,X,J,S,D,00:00,23:59|2025-01-01|72550|Av 16 de Septiembre|4904|Loc 103|Las Palmas|Puebla|Puebla|AOLC930709MMCNPN06|Alta:|AOLC930709MMCNPN06|L,J,S,08:00,13:00|Medicamentos|Medicamentos homeopáticos|Expendio o suministro al público|Medicamentos|Medicamentos herbolarios|Expendio o suministro al público|Medicamentos|Medicamentos vitamínicos|Expendio o suministro al público|Medicamentos|Medicamentos Alopáticos Fracción IV|Expendio o suministro al público|Medicamentos|Medicamentos Alopáticos Fracción V|Expendio o suministro al público|Medicamentos|Medicamentos Alopáticos Fracción VI|Expendio o suministro al público|Medicamentos|Medicamentos biotecnológicos (excepto vacunas)|Expendio o suministro al público|Medicamentos|Medicamentos homeopáticos|Expendio o suministro al público||
          </div>

          <h2 className="text-xl font-bold text-gray-800 mb-4">Sello Digital:</h2>

          <div className="bg-gray-50 p-4 rounded border font-mono text-xs text-gray-600 break-all">
            adSNoNYxq/Z1mxjkxGmlPKa6z3x96B7FYuwdemJgFX10JrFTVgUCUCOjL4num2GeD3Y+BXLzNe50ex36ua8phaeTgLziG60ly9+TzKzzDTObZx/rwMf7rdaWNdr78I/v5NwMU9/4FouCd2UYoSDKAMEuvPBpu09jWBfqy0VWpO78h1V3DfRgJGkQiPGMqQvzwBrXIQbec+tP5YB5C+ZiDPzKElQAd34u3zuCwZSLqi8Q4m0Ysug4/dsEaIKteRs4QlyYBS410UIeTSZmokGuvQlJZ9c69xE2haGnhpthtqABr1Lh89u/gt1LRKjRwtrQgFuhX7BMxh1tD2gNY7cv5w==
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#5e233b] text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center">
              <img
                src="https://ext.same-assets.com/1692098288/1323749308.svg"
                alt="Gobierno de México"
                className="h-16"
              />
            </div>

            <div>
              <h3 className="font-semibold mb-4">Enlaces</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-gray-200">Participa</a></li>
                <li><a href="#" className="hover:text-gray-200">Publicaciones Oficiales</a></li>
                <li><a href="#" className="hover:text-gray-200">Marco Jurídico</a></li>
                <li><a href="#" className="hover:text-gray-200">Plataforma Nacional de Transparencia</a></li>
                <li><a href="#" className="hover:text-gray-200">Alerta</a></li>
                <li><a href="#" className="hover:text-gray-200">Denuncia</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">¿Qué es gob.mx?</h3>
              <p className="text-sm mb-4">
                Es el portal único de trámites, información y participación ciudadana. <a href="#" className="underline">Leer más</a>
              </p>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-gray-200">Portal de datos abiertos</a></li>
                <li><a href="#" className="hover:text-gray-200">Declaración de accesibilidad</a></li>
                <li><a href="#" className="hover:text-gray-200">Aviso de privacidad integral</a></li>
                <li><a href="#" className="hover:text-gray-200">Aviso de privacidad simplificado</a></li>
                <li><a href="#" className="hover:text-gray-200">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-gray-200">Política de seguridad</a></li>
                <li><a href="#" className="hover:text-gray-200">Mapa de sitio</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Denuncia contra servidores públicos</h3>

              <h3 className="font-semibold mb-4 mt-6">Síguenos en</h3>
              <div className="flex space-x-4">
                <img src="https://ext.same-assets.com/1692098288/2133358416.png" alt="Facebook" className="h-6 w-6" />
                <img src="https://ext.same-assets.com/1692098288/1417427579.png" alt="Twitter" className="h-6 w-6" />
                <img src="https://ext.same-assets.com/1692098288/3297388377.png" alt="Instagram" className="h-6 w-6" />
                <img src="https://ext.same-assets.com/1692098288/2703727088.png" alt="YouTube" className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
