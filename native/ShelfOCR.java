package com.cartsnap.app;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.util.Base64;
import com.getcapacitor.*;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.latin.TextRecognizerOptions;
@CapacitorPlugin(name="ShelfOCR")
public class ShelfOCR extends Plugin {
 @PluginMethod public void read(PluginCall call) {
 try {
 byte[] bytes=Base64.decode(call.getString("image",""),Base64.DEFAULT);
 Bitmap bitmap=BitmapFactory.decodeByteArray(bytes,0,bytes.length);
 if(bitmap==null){call.reject("Invalid image");return;}
 com.google.mlkit.vision.text.TextRecognizer recognizer=TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS);
 recognizer.process(InputImage.fromBitmap(bitmap,0)).addOnSuccessListener(result->{
 JSArray lines=new JSArray();
 for(Text.TextBlock block:result.getTextBlocks()) for(Text.Line line:block.getLines()){
 JSObject row=new JSObject();row.put("text",line.getText());row.put("height",line.getBoundingBox()==null?0:line.getBoundingBox().height());lines.put(row);
 }
 JSObject output=new JSObject();output.put("text",result.getText());output.put("lines",lines);call.resolve(output);
 }).addOnFailureListener(e->call.reject("ML Kit recognition failed",e)).addOnCompleteListener(t->{recognizer.close();bitmap.recycle();});
 }catch(Exception e){call.reject("Unable to decode image",e);}
 }
}
