var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupan_lahan_1 = new ol.format.GeoJSON();
var features_tutupan_lahan_1 = format_tutupan_lahan_1.readFeatures(json_tutupan_lahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupan_lahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupan_lahan_1.addFeatures(features_tutupan_lahan_1);
var lyr_tutupan_lahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupan_lahan_1, 
                style: style_tutupan_lahan_1,
                popuplayertitle: 'tutupan_lahan',
                interactive: true,
    title: 'tutupan_lahan<br />\
    <img src="styles/legend/tutupan_lahan_1_0.png" /> empang<br />\
    <img src="styles/legend/tutupan_lahan_1_1.png" /> hutan<br />\
    <img src="styles/legend/tutupan_lahan_1_2.png" /> kebun<br />\
    <img src="styles/legend/tutupan_lahan_1_3.png" /> ladang<br />\
    <img src="styles/legend/tutupan_lahan_1_4.png" /> lahan kosong<br />\
    <img src="styles/legend/tutupan_lahan_1_5.png" /> padang rumput<br />\
    <img src="styles/legend/tutupan_lahan_1_6.png" /> pemukiman<br />\
    <img src="styles/legend/tutupan_lahan_1_7.png" /> sawah<br />\
    <img src="styles/legend/tutupan_lahan_1_8.png" /> semak belukar<br />\
    <img src="styles/legend/tutupan_lahan_1_9.png" /> sungai<br />\
    <img src="styles/legend/tutupan_lahan_1_10.png" /> <br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_tutupan_lahan_1.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_tutupan_lahan_1];
lyr_tutupan_lahan_1.set('fieldAliases', {'id': 'id', 'jenis tutu': 'jenis tutu', 'nilai CP': 'nilai CP', 'tutupan_fi': 'tutupan_fi', });
lyr_tutupan_lahan_1.set('fieldImages', {'id': 'TextEdit', 'jenis tutu': 'TextEdit', 'nilai CP': 'TextEdit', 'tutupan_fi': 'TextEdit', });
lyr_tutupan_lahan_1.set('fieldLabels', {'id': 'no label', 'jenis tutu': 'inline label - always visible', 'nilai CP': 'no label', 'tutupan_fi': 'no label', });
lyr_tutupan_lahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});