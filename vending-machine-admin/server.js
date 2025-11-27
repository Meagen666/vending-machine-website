var express = require("express");
var db = require('./db-connections');
var app = express();
app.use(express.json());
//static files are to be served from the public folder - for eg. html, images, css
app.use(express.static("./public"));

app.route('/vending_machine').get(function(req,res){
    try{
    var sql = `SELECT 
        vending_machine.vending_machine_id, 
        vending_machine.vendor_name, 
        location.school, 
        location.block, 
        location.floor,
        GROUP_CONCAT(DISTINCT item.item_image ORDER BY item.item_id SEPARATOR ',') AS item_images,
        GROUP_CONCAT(DISTINCT CONCAT(item.item_id, ':', item.availability) ORDER BY item.item_id SEPARATOR ',') AS item_details,
        GROUP_CONCAT(DISTINCT payment_method.payment_name SEPARATOR ',') AS payment_methods
    FROM 
        vending_machine 
    JOIN 
        location ON vending_machine.location_id = location.location_id
    JOIN 
        vending_payment ON vending_payment.vending_id = vending_machine.vending_machine_id
    JOIN 
        payment_method ON vending_payment.payment_id = payment_method.payment_id
    JOIN 
        vending_item ON vending_machine.vending_machine_id = vending_item.vending_machine_id
    JOIN 
        item ON vending_item.item_id = item.item_id
    GROUP BY 
        vending_machine.vending_machine_id, 
        vending_machine.vendor_name, 
        location.school, 
        location.block, 
        location.floor;`;
        db.query(sql,function(error,result){
            if (error){
                console.error('Error fetching vending machines:', error);
                return res.status(500).json({ message: 'Internal server error' });
            } else {
                res.json(result)
            }
        });
    }catch (error) {
            console.error('Unexpected error:', error);
            res.status(500).json({ message: 'Unexpected server error' });
        }
    });




app.route("/vending_machine/:id").get(function (req,res){
    try{
        var sql =  `SELECT 
        vending_machine.vending_machine_id, 
        vending_machine.vendor_name, 
        location.school, 
        location.block, 
        location.floor, 
        GROUP_CONCAT(DISTINCT item.item_image SEPARATOR ',') AS item_images,
        GROUP_CONCAT(DISTINCT payment_method.payment_name SEPARATOR ',') AS payment_methods
    FROM 
        vending_machine 
    JOIN 
        location ON vending_machine.location_id = location.location_id
    JOIN 
        vending_payment ON vending_payment.vending_id = vending_machine.vending_machine_id
    JOIN 
        payment_method ON vending_payment.payment_id = payment_method.payment_id
    JOIN 
        vending_item ON vending_machine.vending_machine_id = vending_item.vending_machine_id
    JOIN 
        item ON vending_item.item_id = item.item_id
    WHERE
        vending_machine.vending_machine_id = ?
    GROUP BY 
        vending_machine.vending_machine_id, 
        vending_machine.vendor_name, 
        location.school, 
        location.block, 
        location.floor;`;
        var parameter = [req.params.id];
        db.query(sql, parameter, function (error, result) {
            if (error) {
                console.error('Error fetching vending machine details:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
            if (result.length === 0) {
                return res.status(404).json({ message: 'Vending machine not found' });
            }
            res.json(result);
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected server error' });
    }
});


app.route('/vending_machine/:id/items').get(function (req, res) {
    var vendingMachineId = req.params.id;
    try{
        var sql = `SELECT 
                item.item_name,
                item.item_cost,
                item.item_image,
                item.availability,
                item.item_quantity,
                vending_item.vending_machine_id,
                vending_item.item_id
            FROM 
                vending_item
            JOIN 
                item ON vending_item.item_id = item.item_id
            WHERE 
                vending_item.vending_machine_id = ?
            ORDER BY 
                item.item_id ASC;`;

        const parameter = [vendingMachineId];
        db.query(sql, parameter, function (error, result) {
            if (error) {
                console.error('Error fetching vending machine items:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
                res.json(result);
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected server error' });
    }
});


app.route('/items').post(function(req,res){
    try{
        var { vending_machine_id, item_name, item_cost, item_image, availability, item_quantity } = req.body;
        var sql = `INSERT INTO item (item_name, item_cost, item_image, availability, item_quantity) VALUES (?, ?, ?, ?, ?);`;
        db.query(sql, [item_name, item_cost, item_image, availability, item_quantity,], (error, results) => {
            if (error){
                console.error('Error adding item:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
            const itemId = results.insertId;
            const linkSql = `INSERT INTO vending_item (vending_machine_id, item_id) VALUES (?, ?);`;
            db.query(linkSql, [vending_machine_id, itemId], (linkError) => {
                if (linkError){
                    console.error('Error linking item to vending machine:', linkError);
                    return res.status(500).json({ message: 'Internal server error' });
                }
                res.status(201).json({ message: 'Item added successfully' });
            });
        });
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected server error' });
    }
});

app.route("/items/:id").delete(function (req,res){
    try{
        var sql = "DELETE FROM vending_machine.item WHERE item_id=?"
        var parameter = [req.params.id];
        db.query(sql,parameter, function(error,result){
            if (error){
                console.error('Error deleting item:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Item not found' });
            }
            res.status(200).json({ message: 'Item deleted successfully' });
    });
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected server error' });
    }
});

app.route("/items/:id").get(function(req,res){
    try{
        var{id}=req.params;
        var sql = `SELECT * FROM vending_machine.item WHERE item_id=?`;
        db.query(sql,[id],(err,results)=>{
            if (err){
                console.error('Error fetching item:', err);
                return res.status(500).json({ message: 'Internal server error' });
            }
            if (results.length === 0) {
                return res.status(404).send('Item not found');
            }
            res.status(200).json(results[0]);
    });
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected server error' });
    }
});


app.route("/items/:id").put(function (req, res){
    try{
        var{id} = req.params;
        var{item_name, item_cost, item_image, availability, item_quantity} = req.body;
        var sql = `UPDATE vending_machine.item SET item_name= ?,item_cost=?,item_image=?, availability=?, item_quantity=?
        WHERE item_id=?`;
        db.query(sql,[item_name, item_cost, item_image, availability, item_quantity, id], (err, results) => {
            if (err) {
                console.error('Error update:',err);
                return res.status(500).json({ message: 'Internal server error' });
            }
            if (results.affectedRows === 0) {
                return res.status(404).send('Item not found.');
            }
            res.status(200).json({ message: 'Item updated successfully' });
    });
    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({ message: 'Unexpected server error' });
    }    
});




app.listen(8080,"127.0.0.1");
console.log("web server running @ http://127.0.0.1:8080")